import { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import { Achievement } from '../domain/achievement';
import { AchievementResource, AchievementResponse } from './achievement-response';
import { PokemonState } from '../../pokedex/domain/pokemon-state';

export class AchievementAssembler implements BaseAssembler<Achievement, AchievementResource, AchievementResponse>{
  toEntityFromResource(resource: AchievementResource): Achievement {
    return new Achievement(
      resource.id,
      resource.title,
      resource.description
    );
  }

  toResourceFromEntity(entity: Achievement): AchievementResource {
    return {
      id: entity.id,
      title: entity.title,
      description: entity.description,
    };
  }

  toEntitiesFromResponse(response: AchievementResponse): Achievement[] {
    return response.achievements.map(resource => this.toEntityFromResource(resource));
  }
}
