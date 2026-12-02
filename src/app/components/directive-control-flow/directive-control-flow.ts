import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { isActive } from '@angular/router';

@Component({
  imports: [NgIf, FormsModule, NgFor],
  selector: 'app-directive-control-flow',
  styleUrl: './directive-control-flow.css',
  templateUrl: './directive-control-flow.html',
})
export class DirectiveControlFlow {
  txt1 = '';
  txt2 = '';
  divVisibility: string = 'Hidden';
  txtSearch = '';
  isEAvailable: boolean = false;
  cityList: string[] = ['Pune', 'Mumbai', 'Nagpur', 'Thane', 'Jaipur', 'Indore'];
  employeeList = [
    {
      employee: 'Umar',
      city: 'Pune',
      mobile: '9876543210',
      isActive: true,
    },
    {
      employee: 'Rahul',
      city: 'Mumbai',
      mobile: '9876543211',
      isActive: true,
    },
    {
      employee: 'Amit',
      city: 'Nagpur',
      mobile: '9876543212',
      isActive: false,
    },
    {
      employee: 'Sneha',
      city: 'Delhi',
      mobile: '9876543213',
      isActive: true,
    },
    {
      employee: 'Priya',
      city: 'Bangalore',
      mobile: '9876543214',
      isActive: false,
    },
  ];

  setVisibility(visibility: string) {
    this.divVisibility = visibility;
  }

  setVisibilityByValue() {
    if (this.txt1 == this.txt2) {
      this.divVisibility = 'Visible';
    } else {
      this.divVisibility = 'Hidden';
    }
  }

  checkLetterE() {
    this.isEAvailable = this.txtSearch.includes('e');
  }
}
