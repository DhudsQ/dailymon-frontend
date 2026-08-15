import { Routes } from '@angular/router';

const capturePage = () => import('./views/capture-page/capture-page').then((m) => m.CapturePage);
const captureHistory = () =>
  import('./views/capture-history/capture-history').then((m) => m.CaptureHistory);
export const captureRoutes: Routes = [
  { path: '', loadComponent: capturePage },
  { path: 'history', loadComponent: captureHistory },
];
