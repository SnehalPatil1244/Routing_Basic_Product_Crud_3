import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { Router } from '@angular/router';
import { UsersService } from '../../service/users.service';
import { FairsService } from '../../service/fairs.service';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss']
})
export class NavBarComponent implements OnInit {
  userRole !: string

  constructor(private productservice: ProductService,
    private userservice: UsersService,
    private fairsservice: FairsService,
    private router: Router,
    private authservice : AuthService
  ) { }

  ngOnInit(): void {
    this.userRole = this.authservice.getuserRole()!
    this.authservice.isLoging$.subscribe({
      next : res => {
        this.userRole = res
      }
    })
  }

  ongoproducts() {
    this.productservice.fetchproducts().subscribe(res => {
      this.router.navigate(['/products', res[0].pid], {
        queryParams: { cr: res[0].canReturn }
      })
    })

  }
  ongouser() {
    this.userservice.fetchusers().subscribe(res => {
      this.router.navigate(['/users', res[0].userId], {
        queryParams: { userRole: res[0].userRole }
      })
    })

  }

  ongofairs() {
    this.fairsservice.fetchfairs()
      .subscribe(res => {
        this.router.navigate(['/fairs', res[0].fairId])
      })
  }

  onlogout(){
    this.authservice.LogOut()
    this.router.navigate([''])

  }

}