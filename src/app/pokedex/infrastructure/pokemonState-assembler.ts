import { PokemonState } from '../domain/pokemon-state';
import { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import { PokemonStateResource, PokemonStateResponse } from './pokemonsState-response';


export class PokemonStateAssembler implements BaseAssembler<
  PokemonState,
  PokemonStateResource,
  PokemonStateResponse
> {
  toEntityFromResource(resource: PokemonStateResource): PokemonState {
    return new PokemonState(
      resource.id,
      resource.pokemonId,
      resource.userId,
      resource.firstCaptured,
    );
  }

  toResourceFromEntity(entity: PokemonState): PokemonStateResource {
    return {
      id: entity.id,
      pokemonId: entity.pokemonId,
      userId: entity.userId,
      firstCaptured: entity.firstCaptured,
    };
  }

  toEntitiesFromResponse(response: PokemonStateResponse): PokemonState[] {
    return response.pokemonStates.map(resource => this.toEntityFromResource(resource));
  }
}
