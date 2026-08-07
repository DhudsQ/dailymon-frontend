import { Component, computed, inject, signal } from '@angular/core';
import { PokedexStore } from '../../../application/pokedex.store';
import { Router } from '@angular/router';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatInput, MatLabel } from '@angular/material/input';
import { MatFormField } from '@angular/material/form-field';
import {TranslatePipe} from "@ngx-translate/core";

import {
  MatDialog
} from '@angular/material/dialog';


type PaginationItem =
  | {
  type: 'page';
  value: number;
}
  | {
  type: 'ellipsis';
};

@Component({
  selector: 'app-pokedex-page',
  imports: [
    MatProgressSpinner,
    MatInput,
    MatFormField,
    MatLabel,
    TranslatePipe
  ],
  templateUrl: './pokedex-page.html',
  styleUrl: './pokedex-page.css',
})
export class PokedexPage {
  readonly store = inject(PokedexStore);
  protected router = inject(Router);
  private readonly dialog = inject(MatDialog);

  protected readonly isLoading = this.store.loading;
  protected searchTerm = signal('');
  protected pageIndex = signal(0);
  protected pageSize = signal(8);
  protected capturedPokemonIds=this.store.capturedPokemonIds;
  protected filteredPokemons = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    return this.store
      .pokemons()
      .filter(
        (pokemon) =>
          !term || pokemon.name.toLowerCase().includes(term) || String(pokemon.id).includes(term),
      );
  });

  protected paginatedPokemons = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.filteredPokemons().slice(start, start + this.pageSize());
  });

  protected totalPages = computed(() =>
    Math.ceil(this.filteredPokemons().length / this.pageSize())
  );


  protected visiblePages = computed<PaginationItem[]>(() => {
    const current = this.pageIndex() + 1;
    const total = this.totalPages();

    const pages: PaginationItem[] = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) {
        pages.push({
          type: 'page',
          value: i
        });
      }

      return pages;
    }

    // Primera página
    pages.push({
      type: 'page',
      value: 1
    });

    // ...
    if (current > 4) {
      pages.push({
        type: 'ellipsis'
      });
    }

    const start = Math.max(2, current - 2);
    const end = Math.min(total - 1, current + 2);

    for (let i = start; i <= end; i++) {
      pages.push({
        type: 'page',
        value: i
      });
    }

    // ...
    if (current < total - 3) {
      pages.push({
        type: 'ellipsis'
      });
    }

    // Última página
    pages.push({
      type: 'page',
      value: total
    });

    return pages;
  });

  protected onSearchChange(value: string) {
    this.searchTerm.set(value);
    this.pageIndex.set(0);
  }

  protected fillZeros(id: number) {
    return id.toString().padStart(4, '0');
  }

  protected onPageChange(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  protected goToPokemon(pokemonId: number) {
    if (!this.capturedPokemonIds().has(pokemonId)) return; // no capturado → no navega
    this.router.navigate(['/pokedex/pokemon', pokemonId]);
  }


  protected goToPage(page: number) {
    this.pageIndex.set(page - 1);
  }

  protected nextPage() {
    if (this.pageIndex() < this.totalPages() - 1) {
      this.pageIndex.update(page => page + 1);
    }
  }

  protected previousPage() {
    if (this.pageIndex() > 0) {
      this.pageIndex.update(page => page - 1);
    }
  }

}
