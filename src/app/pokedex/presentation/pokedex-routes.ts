import { Routes } from '@angular/router';

const pokedexPage=()=>import('./views/pokedex-page/pokedex-page').then(m=>m.PokedexPage)
const pokemonPage=()=>import('./views/pokemon-page/pokemon-page').then(m=>m.PokemonPage)

export const pokedexRoutes: Routes = [
  {path: '', loadComponent:pokedexPage},
  {path: 'pokemon/:id', loadComponent:pokemonPage}
];
