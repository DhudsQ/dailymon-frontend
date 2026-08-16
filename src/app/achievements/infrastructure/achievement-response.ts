import { BaseResource, BaseResponse } from '../../shared/infrastructure/base-response';

export interface AchievementResource extends BaseResource {
  id:number;
  title:string;
  description:string;

}

export interface AchievementResponse extends BaseResponse{
  achievements: AchievementResource[];
}
