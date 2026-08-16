import { UnlockedAchievement } from '../domain/unlocked-achievement';
import { UnlockedAchievementResource, UnlockedAchievementsResponse } from './unlockedAchievements-response';
import { BaseAssembler } from '../../shared/infrastructure/base-assembler';

export class UnlockedachievementsAssembler implements BaseAssembler<UnlockedAchievement, UnlockedAchievementResource, UnlockedAchievementsResponse> {
  toEntityFromResource(resource: UnlockedAchievementResource): UnlockedAchievement {
    return new UnlockedAchievement(
      resource.id,
      resource.achievementId,
      resource.achievedAt
    );
  }

  toResourceFromEntity(entity: UnlockedAchievement): UnlockedAchievementResource {
    return {
      id: entity.id,
      achievementId: entity.achievementId,
      achievedAt: entity.achievedAt
    };
  }

  toEntitiesFromResponse(response: UnlockedAchievementsResponse): UnlockedAchievement[] {
    return response.unlockedAchievements.map(resource => this.toEntityFromResource(resource));
  }
}
