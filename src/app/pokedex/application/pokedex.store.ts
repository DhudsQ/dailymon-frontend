import { computed, Injectable, Signal, signal } from '@angular/core';
import { PokemonState } from '../domain/pokemon-state';
import { Pokemon } from '../domain/pokemon';
import { PokedexApi } from '../infrastructure/pokedex-api';
import { retry } from 'rxjs';


@Injectable({providedIn: 'root'})
export class PokedexStore {
  private readonly statesSignal=signal<PokemonState[]>([]);
  private readonly pokemonSignal= signal<Pokemon[]>([]);
  private readonly errorSignal=signal<string | null>(null);
  private readonly loadingSignal= signal<boolean>(false);

  readonly states=this.statesSignal.asReadonly();
  readonly pokemons=this.pokemonSignal.asReadonly();
  readonly error=this.errorSignal.asReadonly();
  readonly statesCount= computed(()=>this.statesSignal().length )
  readonly pokemonCount= computed(()=>this.pokemonSignal().length )
  readonly loading=this.loadingSignal.asReadonly();

  readonly capturedPokemonIds= computed(()=>new Set(this.statesSignal().map(state=>state.pokemonId)))
  constructor(private pokedexApi: PokedexApi ){
    this.loadPokemonStates();
    this.loadPokemons();
  }

  getPokemonStateById(id:number |null | undefined) :Signal<PokemonState|undefined>{
      return computed(()=>id?this.states().find(state=>state.id===id):undefined);
  }

  addPokemonState(pokemonState:PokemonState):void{
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.pokedexApi.createPokemonState(pokemonState).pipe(retry(2)).subscribe({
      next:createdPokemonState=>{
        this.statesSignal.update(states=>[...states,createdPokemonState]);
        this.loadingSignal.set(false);
      },
      error: err=>{
        this.errorSignal.set(this.formatError(err,'Failed to create pokemon state'));
        this.loadingSignal.set(false);
      }
    })
  }

  updatePokemonState(updatedState:PokemonState):void{
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.pokedexApi.updatePokemonState(updatedState).pipe(retry(2)).subscribe({
      next:updatedPokemonState=>{
        this.statesSignal.update(states=>states.map(state=>state.id===updatedPokemonState.id?updatedPokemonState:state));
        this.loadingSignal.set(false);
      },
      error: err=>{
        this.errorSignal.set(this.formatError(err,'Failed to update pokemon state'));
        this.loadingSignal.set(false);
      }
    });
  }

  deletePokemonState(id:number):void{
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.pokedexApi.deletePokemonState(id).pipe(retry(2)).subscribe({
      next:()=>{
        this.statesSignal.update(states=>states.filter(state=>state.id!==id));
        this.loadingSignal.set(false);
        },
      error: err=>{
        this.errorSignal.set(this.formatError(err,'Failed to delete pokemon state'));
        this.loadingSignal.set(false);
      }
    })
  }

  getPokemonById(id:number | null | undefined):Signal<Pokemon|undefined>{
    return computed(()=>id?this.pokemons().find(pokemon=>pokemon.id===id):undefined);
  }

  private loadPokemonStates():void{
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.pokedexApi.getPokemonsState().pipe(retry(2)).subscribe({
      next:states=>{
        this.statesSignal.set(states);
        this.loadingSignal.set(false);
      },
      error: err=>{
        this.errorSignal.set(this.formatError(err,'Failed to load pokemon states'));
        this.loadingSignal.set(false);
      }
    });
  }

  private loadPokemons():void{
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.pokedexApi.getPokemons().pipe(retry(2)).subscribe({
      next:pokemons=>{
        this.pokemonSignal.set(pokemons);
        this.loadingSignal.set(false);
      },
      error: err=>{
        this.errorSignal.set(this.formatError(err,'Failed to load pokemons'));
        this.loadingSignal.set(false);
      },
    })
  }
  private formatError(error: any,  fallback: string): string {
    if (error instanceof Error)
      return error.message.includes('Resource not found') ? `${fallback}: Not found` : error.message;
    return fallback;
  }
}
