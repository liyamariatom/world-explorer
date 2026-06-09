import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pdtdet } from './pdtdet';

describe('Pdtdet', () => {
  let component: Pdtdet;
  let fixture: ComponentFixture<Pdtdet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pdtdet],
    }).compileComponents();

    fixture = TestBed.createComponent(Pdtdet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
