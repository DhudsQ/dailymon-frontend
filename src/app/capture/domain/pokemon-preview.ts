import { BaseEntity } from '../../shared/domain/model/base-entity';

export class PokemonPreview implements BaseEntity{
  private _id: number;
  private _name: string;
  private _pokemonSprite: string;
  constructor(id: number, name: string, pokemonSprite: string) {
    this._id = id;
    this._name = name;
    this._pokemonSprite = pokemonSprite;
  }


  get id(): number {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get pokemonSprite(): string {
    return this._pokemonSprite;
  }
}
