import { PokemonPreview } from './pokemon-preview';

export class Roulette {
  private _winnerId: number;
  private _pokemonPreviews: PokemonPreview[];
  constructor(winnerId: number, pokemonPreviews: PokemonPreview[]) {
    this._winnerId = winnerId;
    this._pokemonPreviews = pokemonPreviews;
  }

  get winnerId(): number {
    return this._winnerId;
  }

  get pokemonPreviews(): PokemonPreview[] {
    return this._pokemonPreviews;
  }
}
