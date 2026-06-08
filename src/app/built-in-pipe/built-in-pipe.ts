import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CustomPipe } from '../custom-pipe';
import { PurePipe } from '../pure-pipe';
import { ImpurePipe } from '../impure-pipe';
import { of } from 'rxjs';

@Component({
  selector: 'app-built-in-pipe',
  imports: [CommonModule,CustomPipe,PurePipe,ImpurePipe],
  templateUrl: './built-in-pipe.html',
  styleUrl: './built-in-pipe.css',
})
export class BuiltInPipe {
  mobileNumber : any = 9826738478
  angularpipes : string = "angular pipe";
  personData = {
    name:'radhika',
    age:22,
    city: 'khargone'
  }
  currentDate : Date = new Date();
  items = of(['Angular', 'React', 'Vue']);

}
