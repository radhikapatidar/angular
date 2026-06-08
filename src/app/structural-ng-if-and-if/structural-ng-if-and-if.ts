import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-structural-ng-if-and-if',
  imports: [CommonModule,FormsModule],
  templateUrl: './structural-ng-if-and-if.html',
  styleUrl: './structural-ng-if-and-if.css',
})
export class StructuralNgIfAndIf {
  isChecked : boolean =false;
  isInputBox: boolean = true;
  input1="";
  input2="";

  onClick(){
    this.isChecked = !this.isChecked;

  }
  showField(){
    this.isInputBox = true;

  }
  hideField(){
    this.isInputBox = false;
  }

}
