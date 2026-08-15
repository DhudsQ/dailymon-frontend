import { Roulette } from '../domain/roulette';
import { PokemonPreviewAssembler } from './pokemon-preview-assembler';
import { RouletteResource } from './captures-response';

export class RouletteAssembler {
  private readonly pokemonPreviewAssembler = new PokemonPreviewAssembler();

  toEntityFromResource(resource: RouletteResource): Roulette {
    const pokemonPreviews = resource.pokemonPreviews.map((p) =>
      this.pokemonPreviewAssembler.toEntityFromResource(p),
    );
    return new Roulette(resource.winnerId, pokemonPreviews);
  }
}
