import { Routes } from '@angular/router';

const capturePage=()=>import('./views/capture-page/capture-page').then(m=>m.CapturePage)
export const captureRoutes: Routes = [
  {path: '', loadComponent:capturePage}
];
