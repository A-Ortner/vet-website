import { Component, inject } from '@angular/core';
import { TextImageCard } from '../shared/text-image-card/text-image-card';
import { SideBar } from '../shared/side-bar/side-bar';
import { AsyncPipe } from '@angular/common';
import { PageService } from '../../service/page.service';
import { map } from 'rxjs';

@Component({
  selector: 'app-grosstiere',
  imports: [TextImageCard, SideBar, AsyncPipe],
  templateUrl: './grosstiere.html',
  styleUrl: './grosstiere.scss',
})
export class Grosstiere {
 private pageService = inject(PageService);
 page$ = this.pageService.getPages().pipe(map(pages => pages.find(page => page.id === '6')));
}
