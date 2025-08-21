import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HashLocationStrategy } from '@angular/common';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
     provideRouter(routes),
     provideHttpClient(withFetch()), // Configuración para usar HttpClient con Fetch

     //implementadndo el HashLocationStrategy

     {
      provide: 'LocationStrategy',
      useClass: HashLocationStrategy
     }
    
    ]
};
