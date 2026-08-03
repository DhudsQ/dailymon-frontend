import { Injectable } from '@angular/core';
import { BaseApi } from '../../shared/infrastructure/base-api';
import { PokemonsApiEndpoint } from './pokemons-api-endpoint';
import { HttpClient } from '@angular/common/http';
import { Pokemon } from '../domain/pokemon';
import { Observable } from 'rxjs';
import { PokemonState } from '../domain/pokemon-state';
import { PokemonsStateApiEndpoint } from './pokemonsState-api-endpoint';


@Injectable({ providedIn: 'root' })
export class PokedexApi extends BaseApi {
  private readonly pokemonsEndpoint: PokemonsApiEndpoint;
  private readonly pokemonsStateEndpoint: PokemonsStateApiEndpoint;

  constructor(http:HttpClient) {
    super();
    this.pokemonsEndpoint=new PokemonsApiEndpoint(http);
    this.pokemonsStateEndpoint=new PokemonsStateApiEndpoint(http);
  }

  getPokemons():Observable<Pokemon[]>{
    return this.pokemonsEndpoint.getAll();
  }
  getPokemon(id:number):Observable<Pokemon>{
    return this.pokemonsEndpoint.getById(id);
  }

  getPokemonsState():Observable<PokemonState[]>{
    return this.pokemonsStateEndpoint.getAll();
  }

  getPokemonState(id:number):Observable<PokemonState>{
    return this.pokemonsStateEndpoint.getById(id);
  }

  createPokemonState(pokemonState:PokemonState):Observable<PokemonState>{
    return this.pokemonsStateEndpoint.create(pokemonState);
  }

  updatePokemonState(pokemonState:PokemonState):Observable<PokemonState>{
    return this.pokemonsStateEndpoint.update(pokemonState, pokemonState.id);
  }
  deletePokemonState(id:number):Observable<void>{
    return this.pokemonsStateEndpoint.delete(id);
  }

}

