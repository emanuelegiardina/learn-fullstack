import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  // Inject dei servizi
  fb = inject(FormBuilder);
  auth = inject(AuthService);
  router = inject(Router);

  /* 
    @Output = il componente figlio può inviare dati al padre.
    
    loginOk → nome dell’evento
    new EventEmitter<string>() → invia una stringa (username)
  */
 // @Output() loginOk = new EventEmitter<string>();

  // Form reattivo con validazioni base
  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  message = '';

  // Quando il form viene inviato
  onSubmit() {
    if (this.loginForm.invalid) return;

    const { username, password } = this.loginForm.value;

    // Chiamo il backend tramite il service
    this.auth.login(username!, password!).subscribe({
      next: (res) => {
        if (res.success) {
          this.message = "Accesso effettuato!" + res.message;
          // Salvo lo stato
          this.auth.loginSuccess(username!);

          // Redirect automatico
          this.router.navigate(['/']);

          // INVIA username alla Home 
         // this.loginOk.emit(username!);
        } else {
          this.message = "Credenziali errate" ;
        }
      },
     error: (err) => {
  if (err.status === 401) {
    this.message = err.error.message; 
  } else {
    this.message = "Errore di comunicazione con il server";
  }
}
      
    });
  }
}
