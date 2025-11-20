import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [FormsModule]
})
export class AppComponent {
  title = 'Auth Client';
  username = '';
  password = '';
  message = '';

  constructor(private authService: AuthService) {}

  doLogin() {
    this.authService.login(this.username, this.password).subscribe({
      next: (res) => this.message = res,
      error: () => this.message = '❌ Errore di login'
    });
  }
}
