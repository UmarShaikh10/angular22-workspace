import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-data-types',
  styleUrl: './data-types.css',
  templateUrl: './data-types.html',
})
export class DataTypes {
  courseName = 'Angular';
  courseStartDate: string = 'Started from 26th Nov';
  rollNo: number = 123;
  productPrice: number = 12.5;
  isActive: boolean = true;
  currentDate: Date = new Date();
  student = null;
  employee = undefined;

  producData = {
    prodName: 'Mobile',
    price: 12500,
    isAvailable: true,
  };

  cityList: string[] = ['Jaipur', 'Nagpur', 'Pune'];
  rollNoList: number[] = [11, 12, 13];
  employeeList = [
    { name: 'Chetan', city: 'Pune' },
    { name: 'Umar', city: 'Mumbai' },
    { name: 'John', city: 'Thane' },
  ];

  videoCount: number | null | undefined;

  constructor() {
    this.courseName = 'Science';
    this.videoCount = undefined;
  }
}
