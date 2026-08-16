import { Injectable } from '@angular/core';
import { BaseApi } from '../../shared/infrastructure/base-api';
import { PokemonsApiEndpoint } from '../../pokedex/infrastructure/pokemons-api-endpoint';
import { PokemonsStateApiEndpoint } from '../../pokedex/infrastructure/pokemonsState-api-endpoint';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pokemon } from '../../pokedex/domain/pokemon';
import { PokemonState } from '../../pokedex/domain/pokemon-state';
import { AchievementsApiEndpoint } from './achievements-api-endpoint';
import { UnlockedAchievementsApiEndpoint } from './unlockedAchievements-api-endpoint';
import { Achievement } from '../domain/achievement';
import { UnlockedAchievement } from '../domain/unlocked-achievement';

@Injectable({ providedIn: 'root' })
export class AchievementsApi extends BaseApi {
  private readonly achievementsEndpoint: AchievementsApiEndpoint;
  private readonly unlockedAchievementsEndpoint: UnlockedAchievementsApiEndpoint;

  constructor(http:HttpClient) {
    super();
    this.achievementsEndpoint=new AchievementsApiEndpoint(http);
    this.unlockedAchievementsEndpoint=new UnlockedAchievementsApiEndpoint(http);
  }

  getAchievements():Observable<Achievement[]>{
    return this.achievementsEndpoint.getAll();
  }
  getAchievement(id:number):Observable<Achievement>{
    return this.achievementsEndpoint.getById(id);
  }

  getUnlockedAchievements():Observable<UnlockedAchievement[]>{
    return this.unlockedAchievementsEndpoint.getAll();
  }

  getUnlockedAchievement(id:number):Observable<UnlockedAchievement>{
    return this.unlockedAchievementsEndpoint.getById(id);
  }

  createUnlockedAchievement(unlockedAchievement:UnlockedAchievement):Observable<UnlockedAchievement>{
    return this.unlockedAchievementsEndpoint.create(unlockedAchievement);
  }



}
