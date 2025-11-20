import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Impostazioni</h2>
    <p>Qui puoi modificare alcune preferenze del tuo account.</p>
  `
})
export class SettingsComponent {}
