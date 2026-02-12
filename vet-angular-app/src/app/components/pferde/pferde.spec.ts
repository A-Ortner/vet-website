import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pferde } from './pferde';

describe('Pferde', () => {
  let component: Pferde;
  let fixture: ComponentFixture<Pferde>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pferde]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pferde);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
