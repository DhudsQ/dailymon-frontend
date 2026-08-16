import { Routes } from '@angular/router';

const achievementsPage=()=>import('./views/achievements-page/achievements-page').then(m=>m.AchievementsPage)

export const achievementsRoutes: Routes = [
  {path: '', loadComponent:achievementsPage}
];
