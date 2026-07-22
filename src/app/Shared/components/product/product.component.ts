import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../model/product';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../service/product.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfiramtionComponent } from '../get-confiramtion/get-confiramtion.component';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  productobj !: IProduct
  productId !: string
  constructor(
    private productservice: ProductService,
    private router: Router,
    private Routes: ActivatedRoute,
    private matdialog: MatDialog,
    private snackbar: SnackbarService
  ) {
    this.Routes.data.subscribe(res => {
      this.productobj = res['products']
      this.productId = res['products'].pid
    })
  }

  ngOnInit(): void {
    // this.getproducts()

  }
  getproducts() {
    //   this.Routes.params.subscribe(param => {
    //     this.productId = param['productId']
    //     if (this.productId) {
    //       this.productservice.fetchproductById(this.productId)
    //         .subscribe({
    //           next: res => {
    //             this.productobj = res
    //           }
    //         })
    //     }
    //   })
  }

  redirecttoedit() {
    this.router.navigate(['/products', this.productId, 'edit'], {
      queryParamsHandling: 'preserve',
      relativeTo: this.Routes
    })
  }

  onRemove() {
    let config = new MatDialogConfig();
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove This Id ${this.productId}`
    let matref = this.matdialog.open(GetConfiramtionComponent, config)
    matref.afterClosed().subscribe(res => {
      if (res) {
        this.productservice.onremoveproduct(this.productId).subscribe({
          next: res => {

            this.snackbar.opensnackbar(res.msg)
            this.productservice.fetchproducts().subscribe({
              next: res => {
                this.router.navigate(['/products', res[0].pid], {
                  queryParams: { cr: res[0].canReturn }
                })
              }
            })
          },
          error: err => {
            console.log(err);

          }
        })
      }
    })



  }

}





