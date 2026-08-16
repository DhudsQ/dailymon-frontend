import { Component, effect, inject, signal } from '@angular/core';
import { Clock } from '../../components/clock/clock';
import { Roulette } from '../../components/roulette/roulette';
import { TranslatePipe } from '@ngx-translate/core';
import { CaptureStore } from '../../../application/capture.store';
import { PokemonPreview } from '../../../domain/pokemon-preview';
import { Router } from '@angular/router';

type Phase = 'preview' | 'spinning' | 'reveal' | 'waiting';

@Component({
  selector: 'app-capture-page',
  imports: [Clock, Roulette, TranslatePipe],
  templateUrl: './capture-page.html',
  styleUrl: './capture-page.css',
})
export class CapturePage {
  readonly store = inject(CaptureStore);
  readonly router = inject(Router);
  protected phase = signal<Phase>('preview');
  protected revealed = signal<PokemonPreview | null>(null);
  protected silhouette = signal<PokemonPreview | null>(null);

  constructor() {
    effect(() => {
      const allowance = this.store.allowance();
      if (!allowance) return;

      if (allowance.remainingCaptures <= 0) {
        if (this.phase() !== 'waiting') {
          this.phase.set('waiting');
        }
        return;
      }

      if (this.phase() === 'waiting') {
        this.silhouette.set(null);
        this.phase.set('preview');
      }

      if (!this.store.roulette() && !this.store.loading()) {
        this.store.startRoulette();
      }
    });

    effect(() => {
      const roulette = this.store.roulette();
      if (roulette && roulette.pokemonPreviews.length && !this.silhouette()) {
        const random =
          roulette.pokemonPreviews[Math.floor(Math.random() * roulette.pokemonPreviews.length)];
        this.silhouette.set(random);
      }
    });
  }

  protected startCapture() {
    if (!this.store.roulette()) return;
    this.phase.set('spinning');
  }

  protected onWinnerSelected(winnerId: number) {
    const winner = this.store.roulette()?.pokemonPreviews.find((p) => p.id === winnerId) ?? null;
    this.revealed.set(winner);
    this.store.captureWinner();
    this.phase.set('reveal');
  }

  protected continue() {
    if (this.store.remainingCaptures() > 0) {
      this.silhouette.set(null);
      this.store.startRoulette();
      this.phase.set('preview');
    } else {
      this.phase.set('waiting');
    }
  }

  protected onClockTimeUp() {
    this.store.refreshAllowance();
  }

  protected goToHistory() {
    this.router.navigate(['/capture/history']);
  }
}
