import { HTTP_INTERCEPTORS, provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling } from '@angular/router';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';
import { appRoutes } from './app.routes';
import { AuthInterceptor } from '@/interceptors/auth.interceptor';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';


/** Aura preset with the brand blue (#0099e3) as the primary colour (buttons, links, focus rings, etc.). */
const BrandPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#eaf7fe',
            100: '#cdeefc',
            200: '#9bdcf9',
            300: '#62c6f3',
            400: '#2faceb',
            500: '#0099e3',
            600: '#007ec0',
            700: '#00659b',
            800: '#004f7a',
            900: '#003c5c',
            950: '#00243a'
        }
    }
});

export const appConfig: ApplicationConfig = {
    providers: [
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
        provideHttpClient(withFetch(),withInterceptorsFromDi()),
        provideRouter(appRoutes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withEnabledBlockingInitialNavigation()),
        provideHttpClient(withFetch()),
        provideAnimationsAsync(),
        providePrimeNG({ theme: { preset: BrandPreset, options: { darkModeSelector: '.app-dark' } } }),
        provideTranslateService({
            fallbackLang: 'en',
            lang: 'en',
            loader: provideTranslateHttpLoader({
                prefix: '/assets/i18n/',   // IMPORTANT: use /assets/ not ./
                suffix: '.json'
            })
        })
    ]
};
