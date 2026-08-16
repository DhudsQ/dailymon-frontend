import { Routes } from '@angular/router';
import { Home } from './shared/presentation/views/home/home';
import { PageNotFound } from './shared/presentation/views/page-not-found/page-not-found';

const pokedexRoutes= ()=>import('./pokedex/presentation/pokedex-routes').then(m=>m.pokedexRoutes)
const captureRoutes = () => import('./capture/presentation/capture-routes').then(m => m.captureRoutes);
const achievementsRoutes = () => import('./achievements/presentation/achievements-routes').then(m => m.achievementsRoutes);
export const routes: Routes = [
  { path: 'home',     component:      Home,                     title: `Home` },
  { path: 'capture', loadChildren: captureRoutes },
  //{ path: 'iam',      loadChildren:   iamRoutes },
    {path:'pokedex',loadChildren: pokedexRoutes},
  {path:'achievements',loadChildren:achievementsRoutes},
  { path: '',         redirectTo:     '/home',                  pathMatch: 'full' },
  { path: '**',       component:  PageNotFound,             title:  `Page Not Found - DailyMon` }

];
