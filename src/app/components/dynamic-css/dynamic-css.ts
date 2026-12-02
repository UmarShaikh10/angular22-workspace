import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  imports: [NgClass, FormsModule, NgStyle],
  selector: 'app-dynamic-css',
  styleUrl: './dynamic-css.css',
  templateUrl: './dynamic-css.html',
})
export class DynamicCss {
  divClassName: string = '';
  isCheckActive: boolean = false;
  dynamicStyle = 'Box';
  myCustomCSS = {
    'background-color': 'green',
    color: 'white',
    border: '4px solid red',
  };

  addBgColor(className: string) {
    this.divClassName = className;
  }

  addCSS(css: string) {
    this.dynamicStyle = css;
  }
}
