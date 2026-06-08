import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SharedData {
  API_URL ="https://jsonplaceholder.typicode.com/posts";

  constructor(private _http :  HttpClient){}

  getUserData(){
    return this._http.get(this.API_URL)
  }
   userData = {
    id : 1,
    name : "radhika",
    username : "radhika",
    email : "radhika2@gmail.com",
    subscription : "basic",
  }

  isEiligibleForSubscription(){
    if(this.userData.subscription == "basic" && this.userData.email.endsWith("@gmail.com")){
      return true;
    }else{
      return false;
    }
  }
}
