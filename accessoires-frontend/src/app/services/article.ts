import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Article {
  id: number;
  name: string;
  price: number;
  in_stock: boolean;
}

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private apiUrl = 'http://127.0.0.1:8000/articles';

  constructor(private http: HttpClient) {}

  getArticles(): Observable<Article[]> {
    return this.http.get<Article[]>(this.apiUrl);
  }
}
