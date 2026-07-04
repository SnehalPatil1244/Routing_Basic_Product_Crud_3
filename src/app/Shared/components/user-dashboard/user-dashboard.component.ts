import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../service/users.service';
import { Iuser } from '../../model/user';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {
userArr : Iuser[] = []
  constructor(private userservice : UsersService) { }

  ngOnInit(): void {
    this.getusers()
  }

  getusers(){
    this.userservice.fetchusers().subscribe({
      next : res => {
        this.userArr = res
      },
      error : err =>{
        console.log(err);
        
      }
    })
  }

}
