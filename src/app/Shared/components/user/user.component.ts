import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../model/product';
import { ProductService } from '../../service/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from '../../service/users.service';
import { Iuser } from '../../model/user';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../service/snackbar.service';
import { GetConfiramtionComponent } from '../get-confiramtion/get-confiramtion.component';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {
  userDetails !: Iuser
  userId !: string

  constructor(private userservice: UsersService,
    private routes: ActivatedRoute,
    private matdialog: MatDialog,
    private router: Router,
    private snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
    // this.userId = this.routes.snapshot.paramMap.get('userId')!
    this.routes.params.subscribe(param => {
      this.userId = param['userId']
      if (this.userId) {
        this.userservice.fetchuserById(this.userId)
          .subscribe({
            next: data => {
              this.userDetails = data
              console.log(data)
            },
            error: err => {
              console.log(err);

            }
          })
      }
    })

  }

  onRemove() {
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove This Id ${this.userId} `
    let matref = this.matdialog.open(GetConfiramtionComponent, config)
    matref.afterClosed().subscribe(res => {
      if (res) {
        this.userservice.onremoveuser(this.userDetails.userId).subscribe(res => {
          this.snackbar.opensnackbar(res.msg)
          this.userservice.fetchusers()
            .subscribe(res => {
              this.router.navigate(['/users', res[0].userId])
            })
        })
      }
    })
  }

}