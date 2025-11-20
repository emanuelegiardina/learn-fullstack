import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
//import { LoginComponent } from '../login/login.component';



@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [ CommonModule],
})
export class HomeComponent {

   constructor(public auth: AuthService) {}

  articles = [
    { title: "Introduzione ad Angular", preview: "Cos’è Angular e perché è così potente..." },
    { title: "Spring Boot per principianti", preview: "Come creare API REST in pochi passi..." }
  ];

  newsList = [
    "Nuova versione Angular rilasciata!",
    "Spring Boot 3.3 introduce nuove funzionalità",
    "Docker Compose guida rapida aggiornata"
  ];
}

/*
  // Ricevo l’username dal login component
  onLoginSuccess(username: string) {
    this.username = username;
  }*/

