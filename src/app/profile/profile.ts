import { Component, OnInit } from '@angular/core';
import { SharedData } from '../shared-data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile  implements OnInit{

  dummyData : any;
  isEiligible : boolean;
  apiData : any;
  // Injected the data from services to profile component usinng constructor
  constructor(private _SharedData : SharedData){
    this.dummyData = this._SharedData.userData;
    this.isEiligible = this._SharedData.isEiligibleForSubscription();
  }
  getData(){
    this._SharedData.getUserData().subscribe(res =>{
      this.apiData = res;
    })
  }
  ngOnInit(){
    this.getData();
  }

  // userData = {
  //   id : 1,
  //   name : "radhika",
  //   username : "radhika",
  //   email : "radhika2@gmail.com",
  // }
}
