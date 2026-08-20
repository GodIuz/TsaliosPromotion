import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealEstateDetail } from './real-estate-detail';

describe('RealEstateDetail', () => {
  let component: RealEstateDetail;
  let fixture: ComponentFixture<RealEstateDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RealEstateDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(RealEstateDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
