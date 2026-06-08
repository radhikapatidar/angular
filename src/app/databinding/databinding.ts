import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedData } from '../shared-data';

@Component({
  selector: 'app-databinding',
  imports: [FormsModule],
  templateUrl: './databinding.html',
  styleUrl: './databinding.css',
})
export class Databinding {
  name: string ="Angular";
  topic: string="Data Binding";
  image: string="https://www.pexels.com/photo/asphalt-road-across-the-forest-8650941/";
  onsave(){
    alert("Data Saved");
  }
  onchange(){
    alert("country changed");
  }
  random=""
   
  dummyData : any;
  isEiligible : boolean;
    // Injected the data from services to profile component usinng constructor
    constructor(private _SharedData : SharedData){
      this.dummyData = this._SharedData.userData;
      this.isEiligible = this._SharedData.isEiligibleForSubscription();
    }

}
