import { Component, inject, signal } from '@angular/core';
import { AchievementsStore } from '../../../application/achievements.store';

@Component({
  selector: 'app-achievements-page',
  imports: [],
  templateUrl: './achievements-page.html',
  styleUrl: './achievements-page.css',
})
export class AchievementsPage {
  protected store= inject(AchievementsStore);
  protected achievements = this.store.achievements;
  protected unlockedAchievementsIds = this.store.unlockedAchievementsIds;
  protected fillZeros(number: number) {
    return number.toString().padStart(3, '0');
  }
}
