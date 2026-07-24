import { FocusMonitor } from '@angular/cdk/a11y';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { UsersService } from '../../service/users.service';
import { SnackbarService } from '../../service/snackbar.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from '../../model/user';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  userForm !: FormGroup
  isinEditMode: boolean = false
  edituser ?: Iuser
  userId !: string
  constructor(private userservice: UsersService,
    private snackbar: SnackbarService,
    private router: Router,
    private routes: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createuserForm()
    this.addskillscontrol()
    this.isPermenamtAddHandler()
    this.isAddSameHandler()
    this.patchvalueinForm()
  }

  isPermenamtAddHandler() {
    this.formcontrols['address'].get('current')?.valueChanges
      .subscribe(val => {
        if (this.formcontrols['address'].get('current')?.valid) {
          this.formcontrols['isAddSame'].enable()
        } else {
          this.formcontrols['isAddSame'].reset()
          this.formcontrols['isAddSame'].disable()
        }
      })
  }

  isAddSameHandler() {
    this.formcontrols['isAddSame'].valueChanges
      .subscribe(val => {
        if (val) {
           console.log(val)
          let currentAdd = this.formcontrols['address'].get('current')?.value
          this.formcontrols['address'].get('permanent')?.patchValue(currentAdd)
          this.formcontrols['address'].get('permanent')?.disable()
        } else if (this.isinEditMode && !val) {
          this.formcontrols['address'].get('permanent')?.patchValue(this.edituser?.address?.permanent)
          this.formcontrols['address'].get('permanent')?.enable()
        }
        else {
          this.formcontrols['address'].get('permanent')?.reset()
          this.formcontrols['address'].get('permanent')?.enable()
        }
      })
  }

  createuserForm() {
    this.userForm = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl('Candidate'),
      profileDescription: new FormControl(null, [Validators.required]),
      profileImage: new FormControl(null, [Validators.required]),
      experienceYears: new FormControl(null, [Validators.required]),
      isActive: new FormControl(null, [Validators.required]),
      isAddSame: new FormControl({ value: false, disabled: true }),
      skills: new FormArray([]),
      address: new FormGroup({
        current: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('India'),
          zipcode: new FormControl(null, [Validators.required])
        }),
        permanent: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('India'),
          zipcode: new FormControl(null, [Validators.required])
        })
      })
    })
  }


  get formcontrols() {
    return this.userForm.controls
  }
  get skillsArr() {
    return this.formcontrols['skills'] as FormArray
  }

  addskillscontrol() {
    let skillscontrol = new FormControl(null, [Validators.required])
    this.skillsArr.push(skillscontrol)
  }

  onusersubmit() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched()
    } else {
      let USerDetails = { ...this.userForm.getRawValue(), userId: Date.now().toString() }
      this.userservice.onadduser(USerDetails)
        .subscribe({
          next: res => {
            this.snackbar.opensnackbar(res.msg)
            this.router.navigate(['/users', res.data.userId])
          },
          error: err => {
            this.snackbar.opensnackbar(err.msg)
          }
        })
    }

  }

  patchvalueinForm() {
    this.userId = this.routes.snapshot.paramMap.get('userId')!
    if (this.userId) {
      this.userservice.fetchuserById(this.userId).subscribe({
        next: res => {
          this.edituser = res
          this.isinEditMode = true
          this.userForm.patchValue(this.edituser)
          if (res.userRole === 'Candidate') {
            this.userForm.disable()
          }
          this.skillsArr.clear()
          this.edituser.skills.forEach(ele => {
            let control = new FormControl({
              value : ele,
              disabled : res.userRole === 'Candidate'
            })
            this.skillsArr.push(control)
          })
        }
      })

    }
  }

  onupdate() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched()
    } else {
      let Updatedobject = { ...this.userForm.getRawValue(), userId: this.userId }
      this.userservice.onupdateuser(Updatedobject)
        .subscribe({
          next: res => {
            this.snackbar.opensnackbar(res.msg)
            this.router.navigate(['/users', res.data.userId])
          },
          error: err => {
            this.snackbar.opensnackbar(err.msg)
          }
        })
    }
  }
  onRemoveskils(i: number) {
    this.skillsArr.removeAt(i)
  }
  canDeactivate(): boolean {
    if (this.userForm.dirty && this.isinEditMode) {
      return confirm('Are You Sure You Wnat TO Discard Changes !!')
    }
    return true
  }

}
