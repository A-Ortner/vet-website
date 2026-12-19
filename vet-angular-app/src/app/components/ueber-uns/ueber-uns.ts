import { Component, inject } from '@angular/core';
import { TextImageCard } from '../shared/text-image-card/text-image-card';
import { SideBar } from '../shared/side-bar/side-bar';
import { AsyncPipe } from '@angular/common';
import { PageService } from '../../service/page.service';
import { map } from 'rxjs';

@Component({
  selector: 'app-ueber-uns',
  imports: [TextImageCard, AsyncPipe, SideBar],
  templateUrl: './ueber-uns.html',
  styleUrl: './ueber-uns.scss',
})
export class UeberUns {
  private pageService = inject(PageService);
  pageErnst$ = this.pageService.getPages().pipe(map(pages => pages.find(page => page.id === '2.1')));
  pageHeidi$ = this.pageService.getPages().pipe(map(pages => pages.find(page => page.id === '2.2')));
  pageSusanne$ = this.pageService.getPages().pipe(map(pages => pages.find(page => page.id === '2.3')));
  pageGeneral$ = this.pageService.getPages().pipe(map(pages => pages.find(page => page.id === '2.4')));
}
