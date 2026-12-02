import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AdminPage } from './components/admin-page/admin-page';
import { UserPage } from './components/user-page/user-page';
import { DataBinding } from './components/data-binding/data-binding';

@Component({
  imports: [AdminPage, UserPage, DataBinding, RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular22-workspace');
}
