import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Itemp } from './itemp';

@Injectable({
  providedIn: 'root',
})
export class Crudd {

  base_URL : string ="http://localhost:3000/users";

// with httpClient with http get request to database
  constructor(private http : HttpClient){} 
  
//get data send the data in fome of observable and to get data we need subscribe it in the file where we want that data
  getData(){
    return this.http.get<Itemp[]>(this.base_URL);
  }

  postData(data : Itemp){
    return this.http.post<Itemp>(this.base_URL,data);
  }

  getDataById(id : number){
    return this.http.get<Itemp>(`${this.base_URL}/${id}`);
  }

  putDataById(id : number, data : Itemp){
    return this.http.put(`${this.base_URL}/${id}`, data);
  }
  
  deleteDataById(id : number){
    return this.http.delete(`${this.base_URL}/${id}`);
  }
}
