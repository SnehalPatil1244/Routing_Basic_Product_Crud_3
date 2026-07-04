import { Component, OnInit } from '@angular/core';
import { Ifairs } from '../../model/fairs';
import { FairsService } from '../../service/fairs.service';

@Component({
  selector: 'app-fairs-dash-board',
  templateUrl: './fairs-dash-board.component.html',
  styleUrls: ['./fairs-dash-board.component.scss']
})
export class FairsDashBoardComponent implements OnInit {
  FairsArr: Ifairs[] = []
  constructor(private fairsservice: FairsService) { }

  ngOnInit(): void {
    this.getfairsDetails()
  }

  getfairsDetails() {
    this.fairsservice.fetchfairs()
      .subscribe({
        next: data => {
          this.FairsArr = data
        },
        error: err => {
          console.log(err);

        }
      })

  }

}
