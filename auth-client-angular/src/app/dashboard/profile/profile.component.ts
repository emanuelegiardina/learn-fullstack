import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Profilo Utente</h2>
    <p>Qui puoi visualizzare le informazioni del tuo account.</p>
  `
  
})
export class ProfileComponent {}
