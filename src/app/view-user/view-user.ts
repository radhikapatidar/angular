import { Component, OnInit } from '@angular/core';
import { Crudd } from '../cruddservices';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-view-user',
  imports: [],
  templateUrl: './view-user.html',
  styleUrl: './view-user.css',
})
export class ViewUser implements OnInit {
  
  UserData : any
  userId!:{
    Uid : number;
  }
  constructor(private crud : Crudd, private activeRoute : ActivatedRoute, private router : Router){
  }
  ngOnInit() : void {
    this.userId = {
      Uid : this.activeRoute.snapshot.params['id']
    }

    this.crud.getDataById(this.userId.Uid).subscribe(res =>{
     this.UserData =res;
    })


  }
  goBack(){
    this.router.navigateByUrl('crud');
  }
}
