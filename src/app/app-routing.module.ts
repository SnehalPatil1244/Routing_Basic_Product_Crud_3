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
import { AuthGuard } from './Shared/service/Auth.Guard';
import { canDeactivateComponent } from './Shared/service/CanDeactivate.Guard';
import { userRoleGuard } from './Shared/service/UserRole.Guard';
import { productresolver } from './Shared/service/product.resolver';
import { singleproductresolver } from './Shared/service/Single-Product.resolver';

const routes: Routes = [
  {
    path: '', //http://localhost:4200  - //base url
    component: AuthComponent,

  },
  {
    path: 'home', //http://localhost:4200  - //base url
    component: HomepageComponent,
    canActivate: [AuthGuard, userRoleGuard],
    data: {
      userRole: ['buyer', 'admin', 'superAdmin']
    }
  },
  {
    path: 'users', //http://localhost:4200  - //base url
    component: UserDashboardComponent,
    canActivate: [AuthGuard, userRoleGuard],
    data: {
      userRole: ['admin', 'superAdmin']
    },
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
        component: UserFormComponent,
        canDeactivate: [canDeactivateComponent]
      },
    ]
  },

  {
    path: 'products', //http://localhost:4200  - //base url
    component: ProductDashboardComponent,
    canActivate: [AuthGuard, userRoleGuard],
    resolve : {
      products : productresolver
    },
    data: {
      userRole: ['buyer', 'admin', 'superAdmin']
    },
    children: [
      {
        path: 'addproduct', //http://localhost:4200  - //base url
        component: ProductFormComponent
      },
      {
        path: ':productId', //http://localhost:4200  - //base url
        component: ProductComponent,
        resolve : {
          products : singleproductresolver
        }
      },
      {
        path: ':productId/edit', //http://localhost:4200  - //base url
        component: ProductFormComponent,
        canDeactivate: [canDeactivateComponent]
      },
    ]
  },
  {
    path: 'fairs', //http://localhost:4200  - //base url
    component: FairsDashBoardComponent,
    canActivate: [AuthGuard, userRoleGuard],
    data: {
      userRole: ['superAdmin']
    },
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
