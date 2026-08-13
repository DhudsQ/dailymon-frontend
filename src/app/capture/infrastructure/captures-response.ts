import { BaseResource } from '../../shared/infrastructure/base-response';

export interface CaptureResource extends BaseResource {
  id: number;
  pokemonId: number;
  capturedAt: Date;
}

export interface PokemonPreviewResource extends BaseResource {
  id: number;
  name: string;
  pokemonSprite: string;
}

export interface CaptureAllowanceResource {
  remainingCaptures: number;
  resetsAt: Date;
}

export interface CaptureHistoryResource {
  pokemon: PokemonPreviewResource;
  capturedAt: Date;
}

export interface RouletteResource {
  winnerId: number;
  pokemonPreviews: PokemonPreviewResource[];
}
