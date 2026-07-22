import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { IProduct } from '../../model/product';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
  products: Array<IProduct> = []
  constructor(private productservice: ProductService,
    private routes: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // this.getproducts()
    this.products = this.routes.snapshot.data['products']
  }

  // getproducts() {
  //   this.productservice.fetchproducts().subscribe({
  //     next: res => {
  //       this.products = res
  //     },
  //     error: err => {
  //       console.log(err);

  //     }
  //   })
  // }

  trackByFun(index: number, product: IProduct) {
    return (product.pid)

  }

}
