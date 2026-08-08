import {BaseEntity} from '../../shared/domain/model/base-entity';


export class Capture implements BaseEntity {
  private _id: number;
  private _pokemonId: number
  private _userId: number;
  private _capturedAt: Date;

  constructor(id: number, pokemonId: number, userId: number, capturedAt: Date) {
    this._id = id;
    this._pokemonId = pokemonId;
    this._userId = userId;
    this._capturedAt = capturedAt;
  }

  get id(): number {
    return this._id;
  }



  get pokemonId(): number {
    return this._pokemonId;
  }


  get userId(): number {
    return this._userId;
  }



  get capturedAt(): Date {
    return this._capturedAt;
  }


}
