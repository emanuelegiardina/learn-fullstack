import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './routes'; 
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    /*
      Attiva il router dell'app basato sul file app.routes.ts.
      Necessario per usare <router-outlet> e routerLink.
    */
    provideRouter(routes),

    /*
      Abilita HttpClient per chiamare il backend
      (UserService usa HttpClient → senza questo darebbe errore)
    */
    provideHttpClient(),

    /*
      Listener globali per errori non gestiti.
      Utile per debug o per logging personalizzato.
    */
    provideBrowserGlobalErrorListeners(),

    /*
      Attiva il controllo delle zone Angular.
      eventCoalescing = true riduce gli eventi DOM → app più efficiente.
    */
    provideZoneChangeDetection({ eventCoalescing: true }),
  ]
};
