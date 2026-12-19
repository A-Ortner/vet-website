import { Component, inject } from '@angular/core';
import { TextImageCard } from '../shared/text-image-card/text-image-card';
import { PageService } from '../../service/page.service';
import { map } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { SideBar } from '../shared/side-bar/side-bar';

@Component({
  selector: 'app-home',
  imports: [TextImageCard, AsyncPipe, SideBar],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
   private pageService = inject(PageService);
  // pages$ = this.pageService.getPages();

   page$ = this.pageService.getPages().pipe(map(pages => pages.find(page => page.id === '1')));
/*    page$ = this.pageService.getPages().pipe(
  tap(pages => console.log('All pages:', pages)),
  map(pages => pages.find(page => page.id === '1')),
  tap(page => console.log('Filtered page:', page)) 
);*/

}
