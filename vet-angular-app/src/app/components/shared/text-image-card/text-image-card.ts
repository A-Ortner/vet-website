import { Component, input } from '@angular/core';
import { MarkdownComponent } from 'ngx-markdown';
import { PageImage } from '../../../service/page.service';

@Component({
  selector: 'text-image-card',
  imports: [MarkdownComponent],
  templateUrl: './text-image-card.html',
  styleUrl: './text-image-card.scss',
})
export class TextImageCard {
  text = input<string | undefined>('');
  images = input<PageImage[]>();
  title = input<string>('')
  imgWidth = input<string>('100%');
}
