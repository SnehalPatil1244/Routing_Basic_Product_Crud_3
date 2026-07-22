import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { IProduct } from "../model/product";
import { inject, Injectable } from "@angular/core";
import { ProductService } from "./product.service";
import { Observable } from "rxjs";


@Injectable({
    providedIn : "root"
})
export class productresolver implements Resolve<IProduct[]>{
    private productservice = inject(ProductService)
      resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): IProduct[] | Observable<IProduct[]> | Promise<IProduct[]> {
        return this.productservice.fetchproducts()
    }
    
}