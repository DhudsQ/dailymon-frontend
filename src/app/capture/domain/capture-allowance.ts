
export class CaptureAllowance  {
  private _remainingCaptures:number;
  private _resetsAt: Date;
  constructor(userId: number, remainingCaptures: number, resetsAt: Date) {
    this._userId = userId;
    this._remainingCaptures = remainingCaptures;
    this._resetsAt = resetsAt;
  }


  get remainingCaptures(): number {
    return this._remainingCaptures;
  }

  get resetsAt(): Date {
    return this._resetsAt;
  }
}
