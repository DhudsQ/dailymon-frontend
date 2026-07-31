import { Component } from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  imports: [TranslatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected seeChangelog(){
    window.open('', '_blank');
  }

  protected goToCapture(){
    window.location.href='/capture';
  }
}
