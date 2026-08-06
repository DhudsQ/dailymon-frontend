import { BaseResponse } from '../../shared/infrastructure/base-response';


export interface PokemonResource extends BaseResponse{
  /*private _id:number;
  private _pokedexNumber:number;
  private _name:string;
  private _stats:number[];
  private _types:string[];
  private _pokemonSprite:string;
  private _description:string;
  private _weight:number;
  * */

  id:number;
  pokedexNumber:number;
  name:string;
  stats:number[];
  types:string[];
  pokemonSprite:string;
  description:string;
  weight:number;
}


export interface PokemonResponse extends BaseResponse{
  pokemons: PokemonResource[];
}

