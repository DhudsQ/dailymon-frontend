import { PokemonPreview } from './pokemon-preview';

export class CaptureHistory {
  constructor(
    public readonly pokemon: PokemonPreview,
    public readonly capturedAt: Date,
  ) {}
}
