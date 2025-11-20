import { Component ,inject} from '@angular/core';
import { FormBuilder, FormGroup, Validators ,ReactiveFormsModule, FormsModule} from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  //form: FormGroup;
  fb = inject(FormBuilder);
  auth = inject(AuthService);
  router = inject(Router);

  
    registerForm =this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
      //  email: ['', Validators.required],
      //city: [''],
     // phone: ['']
    });
  
  message = "";
  
  submit() {
    if (this.registerForm.invalid) {
      this.message = "Compila tutti i campi";
      return;
    }

    const { username, password } = this.registerForm.value;

    this.auth.register(username!, password!).subscribe({
           next: (res) => {
        if(res.success){
        this.message = "Registrazione OK!";

        // Dopo 1 secondo vai al login
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1000);
      }else{
        this.message = "username esiste già";
      }
    },
      error: (err) => {
        if (err.status === 400) {
          this.message = err.error.message + "username esiste";
        } else {
          this.message = "Errore del server.";
        }
      }
    });
  
  }
}
