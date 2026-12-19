import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PageImage {
  image: string;
}

export interface Page {
  id: string,
  title: string;
  slug: string;
  content: string;
  images?: PageImage[];
}

@Injectable({
  providedIn: 'root'
})
export class PageService {

  private http = inject(HttpClient);

  getPages(): Observable<Page[]> {
    console.log('====================================');
    console.log("service called");
    console.log('====================================');
    return this.http.get<Page[]>('/assets/pages.json');
  }
}