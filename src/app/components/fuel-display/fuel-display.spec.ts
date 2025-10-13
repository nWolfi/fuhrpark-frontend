import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FuelDisplay } from './fuel-display';

describe('FuelDisplay', () => {
  let component: FuelDisplay;
  let fixture: ComponentFixture<FuelDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FuelDisplay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FuelDisplay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
