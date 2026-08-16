import { BaseResource } from '../../shared/infrastructure/base-response';

export interface PokemonStateResource extends BaseResource {
  id: number;
  pokemonId: number;
  firstCaptured: Date;
}

export interface PokemonStateResponse extends BaseResource {
  pokemonStates: PokemonStateResource[];
}
