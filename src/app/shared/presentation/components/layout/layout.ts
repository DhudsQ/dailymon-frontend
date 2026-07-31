import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import {RouterLink, RouterOutlet} from '@angular/router';
import { FooterContent } from '../footer-content/footer-content';
import { LanguageSwitcher } from '../language-switcher/language-switcher';
import { TranslatePipe } from '@ngx-translate/core';


@Component({
  selector: 'app-layout',
  imports: [MatToolbar, RouterOutlet, FooterContent, LanguageSwitcher, TranslatePipe, RouterLink],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  isMenuOpen = false;

  options = [
    { link: '/home', label: 'option.home' },
    { link: '/capture', label: 'option.capture' },
    { link: '/pokedex', label: 'option.pokedex' },
    { link: '/achievements', label: 'option.achievements' },
  ];

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
