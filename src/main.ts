// // import { bootstrapApplication } from '@angular/platform-browser';
// // import { appConfig } from './app/app.config';
// // import { App } from './app/app';

// // bootstrapApplication(App, appConfig)
// //   .catch((err) => console.error(err));
// import { bootstrapApplication } from '@angular/platform-browser';
// import { provideRouter } from '@angular/router';
// import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
// import { App } from './app/app';
// import { routes } from './app/app.routes';

// bootstrapApplication(App, {
//   providers: [
//     provideRouter(routes),
//     provideHttpClient(withInterceptorsFromDi())
//   ]
// }).catch(err => console.error(err));

// import { bootstrapApplication } from '@angular/platform-browser';
// import { provideRouter } from '@angular/router';
// import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
// import { App } from './app/app';
// import { routes } from './app/app.routes';

// bootstrapApplication(App, {
//   providers: [
//     provideRouter(routes),
//     provideHttpClient(withInterceptorsFromDi())
//   ]
// }).catch(err => console.error(err));
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './app/interceptors/auth.interceptor';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { routes } from './app/app.routes';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
});