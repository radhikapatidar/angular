import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Crudd } from '../cruddservices';

@Component({
  selector: 'app-create-user',
  imports: [ReactiveFormsModule],
  templateUrl: './create-user.html',
  styleUrl: './create-user.css',
})
export class CreateUser {

  addUserForm : FormGroup;
  constructor(private route : Router,private fb : FormBuilder,private crud  : Crudd){
    this.addUserForm =this.fb.group({
      name : [''],
      username : [''],
      email : ['']
    })
  }
  
  onCancel(){
    this.route.navigateByUrl("crud");

  }
  onSubmit(){
    console.log(this.addUserForm.value);
    this.crud.postData(this.addUserForm.value).subscribe((res) =>{
      this.route.navigateByUrl("crud");
    })
  }
}
