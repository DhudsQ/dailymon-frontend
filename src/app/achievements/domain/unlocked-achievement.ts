import { BaseEntity } from '../../shared/domain/model/base-entity';

export class UnlockedAchievement implements BaseEntity {
    private _id: number;
    private _achievementId: number;
    private _achievedAt: Date;
    constructor(id:number,achievementId: number, achievedAt: Date) {
        this._id = id;
        this._achievementId = achievementId;
        this._achievedAt = achievedAt;
    }
    get achievementId(): number {
        return this._achievementId;
    }
    get achievedAt(): Date {
        return this._achievedAt;
    }

    get id(): number {
      return this._id;
    }
}
