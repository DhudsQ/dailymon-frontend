import { Component } from '@angular/core';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-language-switcher',
  imports: [
    MatButtonToggleGroup,
    MatButtonToggle
  ],
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.css',
})
export class LanguageSwitcher {
  protected currentLang: string='en';

  protected languages: string[]=['en','es'];

  private translate: TranslateService;

  constructor(translate: TranslateService) {
    this.translate = translate;
    this.currentLang = this.translate.getCurrentLang() || 'en';
  }

  useLanguage(lang: string) {
    this.translate.use(lang);
    this.currentLang = lang;
  }
}
