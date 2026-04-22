import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyticsTableComponent } from './analytics-table';

describe('AnalyticsTable', () => {
  let component: AnalyticsTableComponent;
  let fixture: ComponentFixture<AnalyticsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyticsTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalyticsTableComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
