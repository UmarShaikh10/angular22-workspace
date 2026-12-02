import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { form } from '@angular/forms/signals';

@Component({
  imports: [FormsModule],
  selector: 'app-data-binding',
  styleUrl: './data-binding.css',
  templateUrl: './data-binding.html',
})
export class DataBinding {
  course = 'Angular';
  rollNo = 24;
  videoCount = 23;
  myName = 'Umar';
  textColorClassName = 'text-danger';
  inputType = 'date';
  addressRows = 3;
  myPlaceHolderText = 'Enter your Address';
  selectedCity: string = 'Nagpur';
  isChecked: boolean = true;

  showWelcomeText() {
    alert('Welcome to Angular app');
  }

  showSelectedLanguage(language: string) {
    this.course = language;
    alert('Selected language is ' + language);
  }

  onCityChanges() {
    alert('Selected city changed');
  }

  onAddressChanges() {
    console.log('Address changes');
  }
}
