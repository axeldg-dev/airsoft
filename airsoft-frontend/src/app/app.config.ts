import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { provideNgxStripe } from 'ngx-stripe';


import { routes } from './app.routes';
import {provideHttpClient} from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimationsAsync(),
    providePrimeNG({theme: {preset: Aura}}),
    provideNgxStripe('pk_test_51Pd6p3KCuVd7MUBDBOqdxGTSZxMC67iky852DyxhoWtUsR3SfLWQGdLi1mDcD2YmPx44dKbp8hJFNm047Uk2dB3I003P6zzQzf'),
    provideHttpClient()
  ]
};
