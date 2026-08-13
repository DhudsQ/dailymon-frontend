import { Capture } from '../domain/capture';
import { CaptureResource } from './captures-response';

export class CaptureAssembler {
  toEntityFromResource(resource: CaptureResource): Capture {
    return new Capture(resource.id, resource.pokemonId, resource.capturedAt);
  }

  toResourceFromEntity(entity: Capture): CaptureResource {
    return {
      id: entity.id,
      pokemonId: entity.pokemonId,
      capturedAt: entity.capturedAt,
    };
  }
}
