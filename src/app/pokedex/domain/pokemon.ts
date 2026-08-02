import {BaseEntity} from '../../shared/domain/model/base-entity';


export class Pokemon implements BaseEntity{
  private _id:number;
  private _pokedexNumber:number;
  private _name:string;
  private _stats:number[];
  private _types:string[];
  private _pokemonSprite:string;
  private _description:string;
  private _weight:number;

  constructor(id:number, pokedexNumber:number, name:string, stats:number[], types:string[], pokemonSprite:string, description:string, weight:number){
    this._id=id;
    this._pokedexNumber=pokedexNumber;
    this._name=name;
    this._stats=stats;
    this._types=types;
    this._pokemonSprite=pokemonSprite;
    this._description=description;
    this._weight=weight;
  }


  get id(): number {
    return this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  get pokedexNumber(): number {
    return this._pokedexNumber;
  }

  set pokedexNumber(value: number) {
    this._pokedexNumber = value;
  }

  get name(): string {
    return this._name;
  }

  set name(value: string) {
    this._name = value;
  }

  get stats(): number[] {
    return this._stats;
  }

  set stats(value: number[]) {
    this._stats = value;
  }

  get types(): string[] {
    return this._types;
  }

  set types(value: string[]) {
    this._types = value;
  }

  get pokemonSprite(): string {
    return this._pokemonSprite;
  }

  set pokemonSprite(value: string) {
    this._pokemonSprite = value;
  }

  get description(): string {
    return this._description;
  }

  set description(value: string) {
    this._description = value;
  }

  get weight(): number {
    return this._weight;
  }

  set weight(value: number) {
    this._weight = value;
  }
}
