import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-structure-directives-ngforandfor',
  imports: [CommonModule],
  templateUrl: './structure-directives-ngforandfor.html',
  styleUrl: './structure-directives-ngforandfor.css',
})
export class StructureDirectivesNgforandfor {
  employees : any[] =[
    {empName:'Radhika',empId:1, empEmail:'radhika@gmail.com',empDepartment:'CSE'},
    {empName:'shreem',empId:2, empEmail:'shreem@gmail.com',empDepartment:'HR'},
    {empName:'Rohan',empId:3, empEmail:'Rohan@gmail.com',empDepartment:'CSE'}

  ]

}
