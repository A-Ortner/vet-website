import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';
import { PageImage } from '../../../service/page.service';

@Component({
  selector: 'text-image-card',
  imports: [RouterLink, MarkdownComponent],
  templateUrl: './text-image-card.html',
  styleUrl: './text-image-card.scss',
})
export class TextImageCard {
  text = input<string>('');
  images = input<PageImage[]>();
  title = input<string>('')
}
