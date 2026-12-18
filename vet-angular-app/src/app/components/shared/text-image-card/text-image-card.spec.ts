import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextImageCard } from './text-image-card';

describe('TextImageCard', () => {
  let component: TextImageCard;
  let fixture: ComponentFixture<TextImageCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextImageCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextImageCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
