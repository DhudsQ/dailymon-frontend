import { Component, inject, signal } from '@angular/core';
import { AchievementsStore } from '../../../application/achievements.store';
import {TranslatePipe} from "@ngx-translate/core";

@Component({
  selector: 'app-achievements-page',
  imports: [TranslatePipe],
  templateUrl: './achievements-page.html',
  styleUrl: './achievements-page.css',
})
export class AchievementsPage {
  protected store = inject(AchievementsStore);
  protected achievements = this.store.achievements;
  protected unlockedAchievementsIds = this.store.unlockedAchievementsIds;
  protected fillZeros(number: number) {
    return number.toString().padStart(3, '0');
  }
}
