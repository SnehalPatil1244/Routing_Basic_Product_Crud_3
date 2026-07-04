import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Shared/components/home/home.component';
import { UserComponent } from './Shared/components/user/user.component';
import { ProductComponent } from './Shared/components/product/product.component';
import { ProductDashboardComponent } from './Shared/components/product-dashboard/product-dashboard.component';
import { ProductFormComponent } from './Shared/components/product-form/product-form.component';
import { UserDashboardComponent } from './Shared/components/user-dashboard/user-dashboard.component';
import { UserFormComponent } from './Shared/components/user-form/user-form.component';
import { FairsDashBoardComponent } from './Shared/components/fairs-dash-board/fairs-dash-board.component';
import { FairsDetailsComponent } from './Shared/components/fairs-details/fairs-details.component';
import { AuthComponent } from './Shared/components/auth/auth.component';
import { HomepageComponent } from './Shared/components/homepage/homepage.component';

const routes: Routes = [
  {
    path: '', //http://localhost:4200  - //base url
    component: AuthComponent
  },
  {
    path: 'home', //http://localhost:4200  - //base url
    component: HomepageComponent
  },
  {
    path: 'users', //http://localhost:4200  - //base url
    component: UserDashboardComponent,
    children: [
      {
        path: 'addUser', //http://localhost:4200  - //base url
        component: UserFormComponent
      },
      {
        path: ':userId', //http://localhost:4200  - //base url
        component: UserComponent
      },
      {
        path: ':userId/edit', //http://localhost:4200  - //base url
        component: UserFormComponent
      },
    ]
  },

  {
    path: 'products', //http://localhost:4200  - //base url
    component: ProductDashboardComponent,
    children: [
      {
        path: 'addproduct', //http://localhost:4200  - //base url
        component: ProductFormComponent
      },
      {
        path: ':productId', //http://localhost:4200  - //base url
        component: ProductComponent
      },
      {
        path: ':productId/edit', //http://localhost:4200  - //base url
        component: ProductFormComponent
      },
    ]
  },
  {
    path: 'fairs', //http://localhost:4200  - //base url
    component: FairsDashBoardComponent,
    children: [
      {
        path: ':fairsId',
        component: FairsDetailsComponent
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
