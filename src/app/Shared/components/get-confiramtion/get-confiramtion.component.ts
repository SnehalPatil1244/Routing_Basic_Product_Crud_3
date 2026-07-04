import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confiramtion',
  templateUrl: './get-confiramtion.component.html',
  styleUrls: ['./get-confiramtion.component.scss']
})
export class GetConfiramtionComponent implements OnInit {
getdata !: string
  constructor(private matref : MatDialogRef<GetConfiramtionComponent>,
    @Inject(MAT_DIALOG_DATA)  msg : string

  ) {this.getdata = msg }

  ngOnInit(): void {
  }

  onclose(flag : boolean){
    this.matref.close(flag)
  }

}
