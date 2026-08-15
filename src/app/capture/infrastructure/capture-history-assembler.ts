import { CaptureHistory } from '../domain/capture-history';
import { CaptureHistoryResource } from './captures-response';
import { PokemonPreviewAssembler } from './pokemon-preview-assembler';

export class CaptureHistoryAssembler {
  private readonly pokemonPreviewAssembler = new PokemonPreviewAssembler();

  toEntitiesFromResources(resources: CaptureHistoryResource[]): CaptureHistory[] {
    return resources.map((resource) => this.toEntityFromResource(resource));
  }

  toEntityFromResource(resource: CaptureHistoryResource): CaptureHistory {
    return new CaptureHistory(
      this.pokemonPreviewAssembler.toEntityFromResource(resource.pokemon),
      resource.capturedAt,
    );
  }

  toResourceFromEntity(entity: CaptureHistory): CaptureHistoryResource {
    return {
      pokemon: this.pokemonPreviewAssembler.toResourceFromEntity(entity.pokemon),
      capturedAt: entity.capturedAt,
    };
  }
}
