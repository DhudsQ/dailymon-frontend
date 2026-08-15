import {
  afterNextRender,
  Component,
  computed,
  effect,
  HostListener,
  input,
  output,
  signal,
} from '@angular/core';
import { PokemonPreview } from '../../../domain/pokemon-preview';

@Component({
  selector: 'app-roulette',
  imports: [],
  templateUrl: './roulette.html',
  styleUrl: './roulette.css',
})
export class Roulette {
  pokemonPreviews = input<PokemonPreview[]>([]);
  winnerId = input<number>();
  autoSpin = input(false);

  winnerSelected = output<number>();

  rotation = signal(0);
  isSpinning = signal(false);

  private spun = false;

  constructor() {
    effect(() => {
      const pokemons = this.pokemonPreviews();
      const winnerId = this.winnerId();
      if (this.autoSpin() && !this.spun && pokemons.length > 0 && winnerId !== undefined) {
        this.spun = true;
        afterNextRender(() => this.spin());
      }
    });
  }

  spin() {
    const pokemons = this.pokemonPreviews();
    const winnerId = this.winnerId();

    if (this.isSpinning() || !pokemons.length || winnerId === undefined) {
      return;
    }

    const index = pokemons.findIndex((p) => p.id === winnerId);

    if (index === -1) {
      return;
    }

    const count = pokemons.length;
    const sectorAngle = 360 / count;

    // Varias vueltas + centro del sector ganador apuntando arriba
    const showSpins = 6;

    const target = showSpins * 360 + 360 - (index * sectorAngle + sectorAngle / 2);

    this.isSpinning.set(true);
    this.rotation.set(target);
  }

  @HostListener('transitionend', ['$event'])
  onTransitionEnd(e: TransitionEvent) {
    if (e.propertyName !== 'transform') return;
    this.winnerSelected.emit(this.winnerId()!);
    this.isSpinning.set(false);
  }

  private colors = new Map<number, string>();

  sectorColor(id: number) {
    if (!this.colors.has(id)) {
      this.colors.set(id, this.randomColor());
    }
    return this.colors.get(id)!;
  }

  randomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  readonly wheelBackground = computed(() => {
    const pokemons = this.pokemonPreviews();
    const count = pokemons.length;
    const angle = 360 / count;

    let stops = '';
    for (let i = 0; i < count; i++) {
      const color = this.sectorColor(pokemons[i].id);
      stops += `${color} ${i * angle}deg ${(i + 1) * angle}deg, `;
    }

    return `conic-gradient(${stops.slice(0, -2)})`;
  });
}
