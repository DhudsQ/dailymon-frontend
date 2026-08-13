import { computed, Injectable, signal } from '@angular/core';
import { retry } from 'rxjs';
import { Roulette } from '../domain/roulette';
import { CaptureHistory } from '../domain/capture-history';
import { CaptureAllowance } from '../domain/capture-allowance';
import { CaptureApi } from '../infrastructure/capture-api';

@Injectable({ providedIn: 'root' })
export class CaptureStore {
  private readonly rouletteSignal = signal<Roulette | null>(null);
  private readonly allowanceSignal = signal<CaptureAllowance | null>(null);
  private readonly historySignal = signal<CaptureHistory[]>([]);
  private readonly errorSignal = signal<string | null>(null);
  private readonly loadingSignal = signal<boolean>(false);
  private readonly isSpinningSignal = signal<boolean>(false);
  private readonly tickSignal = signal(0);

  readonly roulette = this.rouletteSignal.asReadonly();
  readonly allowance = this.allowanceSignal.asReadonly();
  readonly history = this.historySignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly isSpinning = this.isSpinningSignal.asReadonly();

  readonly countdownSignal = computed(() => {
    this.tickSignal();
    const resetsAt = this.allowanceSignal()?.resetsAt;
    if (!resetsAt) return null;

    const diff = resetsAt.getTime() - Date.now();
    if (diff <= 0) return 'Nueva captura disponible';

    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${hours}h ${minutes}m ${seconds}s`;
  });
  readonly countdown = this.countdownSignal;

  constructor(
    private captureApi: CaptureApi,
  ) {
    this.loadAllowance();
    this.loadHistory();
  }

  private clockInterval: ReturnType<typeof setInterval> | undefined;

  startClock(): void {
    if (this.clockInterval) return;
    this.clockInterval = setInterval(() => this.tickSignal.update(tick => tick + 1), 1000);
  }

  startRoulette(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.captureApi.getRoulette().pipe(retry(2)).subscribe({
      next: roulette => {
        this.rouletteSignal.set(roulette);
        this.isSpinningSignal.set(true);
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to load roulette'));
        this.loadingSignal.set(false);
      },
    });
  }

  stopSpin(): void {
    this.isSpinningSignal.set(false);
  }

  refreshAllowance(): void {
    this.loadAllowance();
  }

  captureWinner(): void {
    const winnerId = this.rouletteSignal()?.winnerId;
    if (winnerId == null) return;

    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.captureApi.capture(winnerId).pipe(retry(2)).subscribe({
      next: () => {
        this.rouletteSignal.set(null);
        this.loadAllowance();
        this.loadHistory();
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to capture pokemon'));
        this.loadingSignal.set(false);
      },
    });
  }

  private loadAllowance(): void {
    this.captureApi.getAllowance().pipe(retry(2)).subscribe({
      next: allowance => this.allowanceSignal.set(allowance),
      error: err => this.errorSignal.set(this.formatError(err, 'Failed to load allowance')),
    });
  }

  readonly remainingCaptures = computed(() => this.allowanceSignal()?.remainingCaptures ?? 0);

  private loadHistory(): void {
    this.loadingSignal.set(true);
    this.captureApi.getHistory().pipe(retry(2)).subscribe({
      next: history => {
        this.historySignal.set(history);
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to load history'));
        this.loadingSignal.set(false);
      },
    });
  }

  private formatError(error: any, fallback: string): string {
    if (error instanceof Error)
      return error.message.includes('Resource not found') ? `${fallback}: Not found` : error.message;
    return fallback;
  }

  readonly resetsAt = computed(() => this.allowanceSignal()?.resetsAt);
}
