import { computed, Injectable, Signal, signal } from '@angular/core';

import { retry } from 'rxjs';
import { UnlockedAchievement } from '../domain/unlocked-achievement';
import { Achievement } from '../domain/achievement';
import { AchievementsApi } from '../infrastructure/achievements-api';


@Injectable({providedIn: 'root'})
export class AchievementsStore {
  private readonly unlockedSignal=signal<UnlockedAchievement[]>([]);
  private readonly achievementsSignal= signal<Achievement[]>([]);
  private readonly errorSignal=signal<string | null>(null);
  private readonly loadingSignal= signal<boolean>(false);

  readonly unlocked=this.unlockedSignal.asReadonly();
  readonly achievements=this.achievementsSignal.asReadonly();
  readonly error=this.errorSignal.asReadonly();
  readonly unlockedCount= computed(()=>this.unlockedSignal().length )
  readonly achievementsCount= computed(()=>this.achievementsSignal().length )
  readonly loading=this.loadingSignal.asReadonly();

  readonly unlockedAchievementsIds= computed(()=>new Set(this.unlockedSignal().map(state=>state.achievementId)))
  constructor(private achievementApi: AchievementsApi ){
    this.loadAchievements();
    this.loadUnlockedAchievements();
  }

  getAchievementById(id:number |null | undefined) :Signal<Achievement|undefined>{
      return computed(()=>id?this.achievements().find(achievement=>achievement.id===id):undefined);
  }

  addUnlockedAchievement(unlockedAchievement:UnlockedAchievement):void{
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.achievementApi.createUnlockedAchievement(unlockedAchievement).pipe(retry(2)).subscribe({
      next:createdUnlockedAchievement=>{
        this.unlockedSignal.update(unlocked=>[...unlocked,createdUnlockedAchievement]);
        this.loadingSignal.set(false);
      },
      error: err=>{
        this.errorSignal.set(this.formatError(err,'Failed to create unlocked achievement'));
        this.loadingSignal.set(false);
      }
    })
  }

  private loadUnlockedAchievements():void{
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.achievementApi.getUnlockedAchievements().pipe(retry(2)).subscribe({
      next:unlockedAchievements=>{
        this.unlockedSignal.set(unlockedAchievements);
        this.loadingSignal.set(false);
      },
      error: err=>{
        this.errorSignal.set(this.formatError(err,'Failed to load unlocked achievements'));
        this.loadingSignal.set(false);
      }
    });
  }

  private loadAchievements():void{
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.achievementApi.getAchievements().pipe(retry(2)).subscribe({
      next:achievements=>{
        this.achievementsSignal.set(achievements);
        this.loadingSignal.set(false);
      },
      error: err=>{
        this.errorSignal.set(this.formatError(err,'Failed to load achievements'));
        this.loadingSignal.set(false);
      },
    })
  }
  private formatError(error: any,  fallback: string): string {
    if (error instanceof Error)
      return error.message.includes('Resource not found') ? `${fallback}: Not found` : error.message;
    return fallback;
  }
}
