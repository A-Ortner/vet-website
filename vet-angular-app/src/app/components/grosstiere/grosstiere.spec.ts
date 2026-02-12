import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Grosstiere } from './grosstiere';

describe('Grosstiere', () => {
  let component: Grosstiere;
  let fixture: ComponentFixture<Grosstiere>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Grosstiere]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Grosstiere);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
