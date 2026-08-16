import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';

import { HttpClient } from '@angular/common/http';
import { Achievement } from '../domain/achievement';
import { AchievementResource, AchievementResponse } from './achievement-response';
import { AchievementAssembler } from './achievement-assembler';

const achievementsEndpointUrl = `${environment.platformProviderApiBaseUrl}${environment.platformProviderAchievementsEndpointPath}`;

export class AchievementsApiEndpoint extends BaseApiEndpoint<Achievement, AchievementResource, AchievementResponse, AchievementAssembler>{
  constructor(http:HttpClient){
    super(http, achievementsEndpointUrl, new AchievementAssembler());
  }

}
