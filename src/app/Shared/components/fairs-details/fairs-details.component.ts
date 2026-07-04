import { Component, OnInit } from '@angular/core';
import { Ifairs } from '../../model/fairs';
import { ActivatedRoute, Params } from '@angular/router';
import { FairsService } from '../../service/fairs.service';

@Component({
  selector: 'app-fairs-details',
  templateUrl: './fairs-details.component.html',
  styleUrls: ['./fairs-details.component.scss']
})
export class FairsDetailsComponent implements OnInit {
  fairsId !: string
  fairsObj !: Ifairs

  constructor(private routes: ActivatedRoute,
    private fairsservice: FairsService
  ) { }

  ngOnInit(): void {
    this.routes.paramMap.subscribe((params) => {
      this.fairsId = params.get('fairsId')!
      if (this.fairsId) {
        this.fairsservice.FetchfairsById(this.fairsId)
          .subscribe({
            next: data => {
              this.fairsObj = data
            },
            error: err => {
              console.log(err);

            }
          })
      }
    })
  }

}
