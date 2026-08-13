import { Component, inject } from '@angular/core';
import { CaptureStore } from '../../../application/capture.store';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-capture-history',
  imports: [TranslatePipe],
  templateUrl: './capture-history.html',
  styleUrl: './capture-history.css',
})
export class CaptureHistory {
  protected store = inject(CaptureStore);
  protected captureHistory = this.store.history;

  protected fillZeros(id: number) {
    return id.toString().padStart(4, '0');
  }

  protected formatDate(date: Date) {
    const dateObj=new Date(date);
    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  }
}
