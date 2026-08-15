import { Component, computed, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-clock',
  imports: [],
  templateUrl: './clock.html',
  styleUrl: './clock.css',
})
export class Clock {
  resetsAt = input<Date>();
  protected timeUp = output<void>();
  protected now = signal(new Date());
  protected remainingTime = computed(() => {
    const resetsAt = this.resetsAt();
    if (!resetsAt) return '--:--:--';
    const now = this.now();
    const timeLeft = resetsAt.getTime() - now.getTime();
    if (timeLeft <= 0) {
      return '00:00:00';
    }
    const totalSeconds = Math.floor(timeLeft / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  });

  private intervalId?: ReturnType<typeof setInterval>;
  private previousResetsAt?: number;
  private emitted = false;

  constructor() {
    this.intervalId = setInterval(() => this.tick(), 1000);
  }

  private tick() {
    this.now.set(new Date());

    const resetTime = this.resetsAt()?.getTime();
    if (resetTime !== undefined && this.previousResetsAt !== resetTime) {
      this.previousResetsAt = resetTime;
      this.emitted = false;
    }

    if (resetTime !== undefined && this.now().getTime() >= resetTime && !this.emitted) {
      this.emitted = true;
      this.timeUp.emit();
    }
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }
}
