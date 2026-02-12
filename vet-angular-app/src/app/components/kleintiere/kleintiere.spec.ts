import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kleintiere } from './kleintiere';

describe('Kleintiere', () => {
  let component: Kleintiere;
  let fixture: ComponentFixture<Kleintiere>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kleintiere]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Kleintiere);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
