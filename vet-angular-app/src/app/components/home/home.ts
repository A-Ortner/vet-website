import { Component, inject } from '@angular/core';
import { TextImageCard } from '../shared/text-image-card/text-image-card';
import { PageService } from '../../service/page.service';
import { ResponsiveService } from '../../service/responsive.service';
import { map , tap} from 'rxjs';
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
  page$ = this.pageService.getPages().pipe(map(pages => pages.find(page => page.id === '1')));

  private responsive = inject(ResponsiveService);

  isMobile = this.responsive.isMobile;

}
