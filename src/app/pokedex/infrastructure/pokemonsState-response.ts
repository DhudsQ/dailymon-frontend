import { BaseResource } from '../../shared/infrastructure/base-response';

/*private _id: number;
  private _pokemonId: number;
  private _userId: number;
  private _firstCaptured: Date;*/
export interface PokemonStateResource extends BaseResource {
  id:number;
  pokemonId:number;
  userId:number;
  firstCaptured:Date;
}

export interface PokemonStateResponse extends BaseResource {
  pokemonStates: PokemonStateResource[];
}
