import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

/*
  bootstrapApplication:
  ---------------------
  - Avvia l'app Angular
  - Non usa più NgModule in angular moderno
  - Usa componenti standalone

  Qui diciamo:
  -> "Avvia l'app partendo da AppComponent"
  -> "AppConfig contiene i provider (router, http, ecc.)"
*/
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
