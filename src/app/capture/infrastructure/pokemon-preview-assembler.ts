import { PokemonPreview } from '../domain/pokemon-preview';
import { PokemonPreviewResource } from './captures-response';

export class PokemonPreviewAssembler {
  toEntityFromResource(resource: PokemonPreviewResource): PokemonPreview {
    return new PokemonPreview(resource.id, resource.name, resource.pokemonSprite);
  }

  toResourceFromEntity(entity: PokemonPreview): PokemonPreviewResource {
    return {
      id: entity.id,
      name: entity.name,
      pokemonSprite: entity.pokemonSprite,
    };
  }
}
