import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaptureHistory } from './capture-history';

describe('CaptureHistory', () => {
  let component: CaptureHistory;
  let fixture: ComponentFixture<CaptureHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaptureHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(CaptureHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
