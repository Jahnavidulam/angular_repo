import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  email = '';
  password = '';

  login() {
    if (this.email && this.password) {
      alert(`Login successful!\nEmail: ${this.email}`);
    } else {
      alert('Please enter email and password.');
    }
  }

}