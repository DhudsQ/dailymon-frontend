import { Component, computed, inject } from '@angular/core';
import { PokedexStore } from '../../../application/pokedex.store';
import { ActivatedRoute, Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-pokemon-page',
  imports: [MatIcon, MatButton, TranslatePipe],
  templateUrl: './pokemon-page.html',
  styleUrl: './pokemon-page.css',
})
export class PokemonPage {
  protected STATS_LABELS = ['HP', 'Attack', 'Defense', 'Sp. Atk', 'Sp. Def', 'Speed'];
  protected TYPE_ICONS: Record<string, string> = {
    normal:
      'https://archives.bulbagarden.net/media/upload/thumb/a/ae/Normal_icon.png/30px-Normal_icon.png',
    fire: 'https://archives.bulbagarden.net/media/upload/thumb/5/5e/Fire_icon.png/30px-Fire_icon.png',
    water:
      'https://archives.bulbagarden.net/media/upload/thumb/7/7f/Water_icon.png/30px-Water_icon.png',
    electric:
      'https://archives.bulbagarden.net/media/upload/thumb/a/af/Electric_icon.png/30px-Electric_icon.png',
    grass:
      'https://archives.bulbagarden.net/media/upload/thumb/c/cb/Grass_icon.png/30px-Grass_icon.png',
    ice: 'https://archives.bulbagarden.net/media/upload/thumb/8/83/Ice_icon.png/30px-Ice_icon.png',
    fighting:
      'https://archives.bulbagarden.net/media/upload/thumb/7/7d/Fighting_icon.png/30px-Fighting_icon.png',
    poison:
      'https://archives.bulbagarden.net/media/upload/thumb/8/84/Poison_icon.png/30px-Poison_icon.png',
    ground:
      'https://archives.bulbagarden.net/media/upload/thumb/5/58/Ground_icon.png/30px-Ground_icon.png',
    flying:
      'https://archives.bulbagarden.net/media/upload/thumb/f/f0/Flying_icon.png/30px-Flying_icon.png',
    psychic:
      'https://archives.bulbagarden.net/media/upload/thumb/a/a6/Psychic_icon.png/30px-Psychic_icon.png',
    bug: 'https://archives.bulbagarden.net/media/upload/thumb/7/79/Bug_icon.png/30px-Bug_icon.png',
    rock: 'https://archives.bulbagarden.net/media/upload/thumb/f/ff/Rock_icon.png/30px-Rock_icon.png',
    ghost:
      'https://archives.bulbagarden.net/media/upload/thumb/8/82/Ghost_icon.png/30px-Ghost_icon.png',
    dragon:
      'https://archives.bulbagarden.net/media/upload/thumb/9/91/Dragon_icon.png/30px-Dragon_icon.png',
    dark: 'https://archives.bulbagarden.net/media/upload/thumb/3/33/Dark_icon.png/30px-Dark_icon.png',
    steel:
      'https://archives.bulbagarden.net/media/upload/thumb/b/b8/Steel_icon.png/30px-Steel_icon.png',
    fairy:
      'https://archives.bulbagarden.net/media/upload/thumb/5/5a/Fairy_icon.png/30px-Fairy_icon.png',
  };
  protected TYPE_COLORS: Record<string, string> = {
    normal: '#A8A77A',
    fire: '#EE8130',
    water: '#6390F0',
    electric: '#F7D02C',
    grass: '#7AC74C',
    ice: '#96D9D6',
    fighting: '#C22E28',
    poison: '#A33EA1',
    ground: '#E2BF65',
    flying: '#A98FF3',
    psychic: '#F95587',
    bug: '#A6B91A',
    rock: '#B6A136',
    ghost: '#735797',
    dragon: '#6F35FC',
    dark: '#705746',
    steel: '#B7B7CE',
    fairy: '#D685AD',
  };
  protected statNames = ['HP', 'Atk', 'Def', 'SpA', 'SpD', 'Spe'];
  readonly store = inject(PokedexStore);
  protected route = inject(ActivatedRoute);
  protected pokemonId = toSignal(
    this.route.paramMap.pipe(map((params) => Number(params.get('id')))),
  );
  private readonly router = inject(Router);


  protected isCaptured = computed(() => {
    const id=this.pokemonId();
    return !!id && this.store.capturedPokemonIds().has(id);
  });
  protected readonly pokemon = computed(() => {
    const id = this.pokemonId();
    return id ? this.store.getPokemonById(id) : undefined;
  });

  goBack() {
    this.router.navigate(['pokedex']);
  }

  protected fillZeros(id: number) {
    return id.toString().padStart(4, '0');
  }

  getStatPercentage(stat: number): number {
    return (stat / 255) * 100;
  }

  getStatColor(stat: number): string {
    if (stat < 50) return '#F34444'; // Rojo
    if (stat < 75) return '#FF7F0F'; // Naranja
    if (stat < 100) return '#FFDD57'; // Amarillo
    if (stat < 125) return '#A0E515'; // Verde claro
    return '#23CD5E'; // Verde
  }
}
