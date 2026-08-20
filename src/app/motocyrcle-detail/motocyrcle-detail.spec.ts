import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MotocyrcleDetail } from './motocyrcle-detail';

describe('MotocyrcleDetail', () => {
  let component: MotocyrcleDetail;
  let fixture: ComponentFixture<MotocyrcleDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MotocyrcleDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(MotocyrcleDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
