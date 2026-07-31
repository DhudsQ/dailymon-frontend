import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { FooterContent } from '../footer-content/footer-content';
import { LanguageSwitcher } from '../language-switcher/language-switcher';
import { TranslatePipe } from '@ngx-translate/core';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-layout',
  imports: [
    MatToolbar,
    RouterOutlet,
    MatMenu,
    FooterContent,
    LanguageSwitcher,
    TranslatePipe,
    MatMenuItem,
    RouterLink,
    MatIcon,
    MatIconButton,
    MatMenuTrigger,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  options = [
    { link: '/home', label: 'option.home' },
    { link: '/capture', label: 'option.capture' },
    { link: '/pokedex', label: 'option.pokedex' },
    { link: '/achievements', label: 'option.achievements' },
  ];
}
