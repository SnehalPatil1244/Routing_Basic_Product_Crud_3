import { Component, inject, OnInit } from '@angular/core';
import { SpinnerService } from './Shared/service/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  isLoading : boolean = false
  private spinnerservice  = inject(SpinnerService)
  title = 'Routing_Basic_Product_Crud_3';

    ngOnInit(): void {
      this.spinnerservice.isLoadingObs$.subscribe({
        next : res => {
          this.isLoading = res

        }
      })
   
  }
}
