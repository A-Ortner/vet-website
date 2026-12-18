import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'text-image-card',
  imports: [RouterLink],
  templateUrl: './text-image-card.html',
  styleUrl: './text-image-card.scss',
})
export class TextImageCard {
  text = input<string>('');
  image = input();
  title = input<string>('')
}
