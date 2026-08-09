import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  title = 'Student Management System';

  description = 'Welcome to our Angular Student Management Application';

  studentCount = 25;

  showMessage() {
    alert('Welcome to the Student Management System!');
  }
}