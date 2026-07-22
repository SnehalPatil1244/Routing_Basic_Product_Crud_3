import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { SnackbarService } from '../../service/snackbar.service';
import { Router } from '@angular/router';
import { ILogin, ISingIn } from '../../model/auth';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
  isAllreadyHasAccount: boolean = false
  LoginForm  !: FormGroup
  SingUpForm !: FormGroup

  constructor(private authservice: AuthService,
    private snackbar: SnackbarService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.createLoginForm()
    this.createSignUpForm()
  }

  createLoginForm() {
    this.LoginForm = new FormGroup({
      email: new FormControl(null, Validators.required),
      password: new FormControl(null, Validators.required)
    })
  }
  createSignUpForm() {
    this.SingUpForm = new FormGroup({
      email: new FormControl(null, Validators.required),
      password: new FormControl(null, Validators.required),
      userRole: new FormControl(null, Validators.required)
    })
  }

  get l() {
    return this.LoginForm.controls
  }

  get s() {
    return this.SingUpForm.controls
  }

  onLogin() {
    if (this.LoginForm.invalid) {
      this.LoginForm.markAllAsTouched()
    } else {
      let userdetails: ILogin = {
        ...this.LoginForm.value
      }
      this.authservice.login(userdetails).subscribe({
        next: res => {
          this.snackbar.opensnackbar(res.message)
          this.authservice.saveToken(res.token)
          this.authservice.saveUserRole(res.userRole)
          this.authservice.isLoging$.next(res.userRole)
          this.router.navigate(['/home'])
        },
        error: err => {
          this.snackbar.opensnackbar(err.error.message)
        }
      })
    }

  }

  onSignup() {
    if (this.SingUpForm.invalid) {
      this.SingUpForm.markAllAsTouched()
    } else {
      let userdetails: ISingIn = {
        ...this.SingUpForm.value
      }
      this.authservice.SingIn(userdetails).subscribe({
        next: res => {
          this.snackbar.opensnackbar(res.message)
          this.isAllreadyHasAccount = true
        },
        error: err => {
          this.snackbar.opensnackbar(err.error.message)
          this.isAllreadyHasAccount = true
        }
      })
    }

  }

}
