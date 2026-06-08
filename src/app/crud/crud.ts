import { Component, OnInit } from '@angular/core';
import { Crudd } from '../cruddservices';
import { User } from '../user';
import { CommonModule } from '@angular/common';
import { Itemp } from '../itemp';
import { Router } from '@angular/router';
import id from '@angular/common/locales/id';

@Component({
  selector: 'app-crud',
  imports: [CommonModule],
  templateUrl: './crud.html',
  styleUrl: './crud.css',
})
export class Crud implements OnInit{
    dummyData : Itemp[] =[];
   constructor(private _crud : Crudd ,private router :Router){}
   
   getAllData(){
    this._crud.getData().subscribe(res =>{
      this.dummyData = res;
    });
  }
  ngOnInit(): void {
    this.getAllData();
  }
//when the button is called it navigate to create new user component
  addNewUser(){
   this.router.navigateByUrl("create-user");
  }
  onUpdate(id :number){
    this.router.navigate(['update-user',id]);

  }
  onView(id : number){
    this.router.navigate(['view-user',id]);
  }

  onDelete(id : number){
    this._crud.deleteDataById(id).subscribe(res =>{
      alert("data deleted successfully");
      this.getAllData();
    })
  }

}
