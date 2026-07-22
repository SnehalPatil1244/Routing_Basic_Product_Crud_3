import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { IProduct } from '../../model/product';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';
import { ActivatedRoute, Router } from '@angular/router';
import { retry } from 'rxjs';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  ProductForm !: FormGroup
  isinEditMode: boolean = false
  DisalbleUpdatebtn: boolean = false
  productId !: string

  constructor(private productservice: ProductService,
    private snackbar: SnackbarService,
    private router: Router,
    private Routes: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createproductForm()
    this.patchproductdata()



    this.Routes.queryParams.subscribe(res => {
      if (res['cr'] == 0) {
        this.ProductForm.disable()
        this.DisalbleUpdatebtn = true
      } else {
        this.ProductForm.enable()
        this.DisalbleUpdatebtn = false
      }
    })
  }

  createproductForm() {
    this.ProductForm = new FormGroup({
      pname: new FormControl(null, [Validators.required]),
      pprice: new FormControl(null, [Validators.required]),
      pstatus: new FormControl('In-Progress'),
      pdescription: new FormControl(null, [Validators.required]),
      pimage: new FormControl(null, [Validators.required]),
      canReturn: new FormControl(1)


    })
  }

  productsubmit() {
    let productobj = this.ProductForm.value;
    if (this.ProductForm.invalid) {
      this.ProductForm.markAllAsTouched()
    } else {
      let product: IProduct = {
        ...this.ProductForm.value, pid: Date.now().toString()
      }
      this.productservice.createproduct(product).subscribe({
        next: res => {
          this.ProductForm.reset()
          this.snackbar.opensnackbar(res.msg)
          this.router.navigate(['products', product.pid], {
            queryParams: { cr: res.data.canReturn }
          })
        },
        error: err => {
          console.log(err);

        }
      })
    }
  }

  patchproductdata() {
    this.productId = this.Routes.snapshot.paramMap.get('productId')!
    if (this.productId) {
      this.isinEditMode = true
      this.productservice.fetchproductById((this.productId))
        .subscribe({
          next: res => {
            this.ProductForm.patchValue(res)
          }
        })
    }
  }

  updateproduct() {

    if (this.ProductForm.invalid) {
      this.ProductForm.markAllAsTouched()
    } else {
      let updateproduct: IProduct = {
        ...this.ProductForm.value, pid: this.productId
      }
      this.productservice.updateproduct(updateproduct).subscribe({
        next: res => {
          this.ProductForm.reset()
          this.isinEditMode = false
          this.snackbar.opensnackbar(res.msg)
          this.router.navigate(['products', updateproduct.pid], {
            queryParams: { cr: updateproduct.canReturn }
          })
        },
        error: err => {
          console.log(err);

        }
      })
    }

  }
  canDeactivate(): boolean {
    if (this.ProductForm.dirty && this.isinEditMode) {
      return confirm('Are You Sure You Want To Discard The changes !!')
    }
    return true
  }


}
