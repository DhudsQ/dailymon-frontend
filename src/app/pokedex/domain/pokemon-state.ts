import { BaseEntity } from '../../shared/domain/model/base-entity';


export class PokemonState implements BaseEntity{
  private _id: number;
  private _pokemonId: number;
  private _userId: number;
  private _firstCaptured: Date;

  constructor(id: number, pokemonId: number, userId: number, firstCaptured: Date) {
    this._id = id;
    this._pokemonId = pokemonId;
    this._userId = userId;
    this._firstCaptured = firstCaptured;
  }


  get id(): number {
    return this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  get pokemonId(): number {
    return this._pokemonId;
  }

  set pokemonId(value: number) {
    this._pokemonId = value;
  }

  get userId(): number {
    return this._userId;
  }

  set userId(value: number) {
    this._userId = value;
  }

  get firstCaptured(): Date {
    return this._firstCaptured;
  }

  set firstCaptured(value: Date) {
    this._firstCaptured = value;
  }
}
