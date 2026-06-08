import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../user';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-template-driven-fome',
  imports: [FormsModule, JsonPipe],
  templateUrl: './template-driven-fome.html',
  styleUrl: './template-driven-fome.css',
})
export class TemplateDrivenFome implements OnInit {
  userObject : User ={}
  onSubmit(userForm: NgForm) {
    console.log(userForm.value);
  }
  ngOnInit(): void {
    this.userObject ={
    firstName: "Radhika",
    lastName: "patidar",
    email: "radhika@hjn",
    password: 2789,
    isChecked: true
    }
  }
  setValues(userForm : NgForm){
  let obj = {
    firstName: "Radhika",
    lastName: "patidar",
    email: "radhika@hjn",
    password: 2789,
    isChecked: true
  }
  userForm.setValue(obj)
  }
  patchValues(userForm : NgForm){
    let obj = {
    firstName: "Radhika",
    lastName: "patidar",
    email: "radhika@hjn",
    }
    userForm.control.patchValue(obj)
  }
 
  resetValues(userForm : NgForm){
    userForm.reset()
  }

}
