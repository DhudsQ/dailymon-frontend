import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { Achievement } from '../domain/achievement';
import { AchievementResource, AchievementResponse } from './achievement-response';
import { AchievementAssembler } from './achievement-assembler';
import { HttpClient } from '@angular/common/http';
import { UnlockedAchievement } from '../domain/unlocked-achievement';
import { UnlockedAchievementResource, UnlockedAchievementsResponse } from './unlockedAchievements-response';
import { UnlockedachievementsAssembler } from './unlockedachievements-assembler';

const unlockedAchievementsEndpointUrl = `${environment.platformProviderApiBaseUrl}${environment.platformProviderUnlockedAchievementsEndpointPath}`;

export class UnlockedAchievementsApiEndpoint extends BaseApiEndpoint<UnlockedAchievement, UnlockedAchievementResource, UnlockedAchievementsResponse, UnlockedachievementsAssembler>{
  constructor(http:HttpClient){
    super(http, unlockedAchievementsEndpointUrl, new UnlockedachievementsAssembler());
  }

}
