import { BaseResource, BaseResponse } from '../../shared/infrastructure/base-response';

export interface UnlockedAchievementResource extends BaseResource  {
  id:number;
  achievementId:number;
  achievedAt:Date;
}

export interface UnlockedAchievementsResponse extends BaseResponse{
  unlockedAchievements: UnlockedAchievementResource[];
}
