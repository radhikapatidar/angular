import { Component, Input, OnChanges, SimpleChanges, OnInit } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [RouterLink],
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
})
export class User implements OnChanges, OnInit {
  @Input() inputData: any;

  constructor(private router: Router, private route: ActivatedRoute){
    console.log("constructor called")
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      console.log('route params changed', params);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("ngOnChanges called")
    console.log(changes)
  }

  loginData(){
    this.router.navigate(["signals"])
  }
  
  //  loginData(){
  //   this.router.navigateByUrl("signals")
  // }
}
