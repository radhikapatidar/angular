import { Component ,OnInit} from '@angular/core';
import { Crudd } from '../cruddservices';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-user',
  imports: [ReactiveFormsModule],
  templateUrl: './update-user.html',
  styleUrl: './update-user.css',
})
export class UpdateUser implements OnInit {
   updateUserForm : FormGroup;

  constructor(private crud : Crudd, private activeRoute : ActivatedRoute,private router : Router,private fb : FormBuilder){
     this.updateUserForm =this.fb.group({
      id: [''],
      name : [''],
      username : [''],
      email : ['']
    })
  }
  userData : any;

  userId!: {
    uid: number;
  };

  ngOnInit() : void {
    this.userId = {
      uid: this.activeRoute.snapshot.params['id']
    }
    console.log(this.userId.uid);

    this.crud.getDataById(this.userId.uid).subscribe(res =>{
      console.log(res);
      this.userData = res;
      this.updateUserForm.setValue({
      id : this.userData.id,
      name : this.userData.name,
      username : this.userData.username,
      email : this.userData.email
    })
    })
   
  }
  onCancel(){
    this.router.navigateByUrl("crud")
  }

  onSubmit(){
    this.crud.putDataById(this.userId.uid,this.updateUserForm.value).subscribe(res =>{
      console.log(res);
      this.router.navigateByUrl("crud")
    })

  }
}
