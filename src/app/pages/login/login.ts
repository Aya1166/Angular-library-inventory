import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {

  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.authService.login(this.email, this.password)
      .then(() => this.router.navigate(['/']))
      .catch(err => alert(err.message));
  }

  register() {
    this.authService.register(this.email, this.password)
      .then(() => alert('Account created'))
      .catch(err => alert(err.message));
  }
}