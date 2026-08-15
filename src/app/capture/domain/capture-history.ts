import { PokemonPreview } from './pokemon-preview';

export class CaptureHistory {
  constructor(
    private readonly _pokemon: PokemonPreview,
    private readonly _capturedAt: Date,
  ) {}
  get pokemon(): PokemonPreview {
    return this._pokemon;
  }
  get capturedAt(): Date {
    return this._capturedAt;
  }
}
