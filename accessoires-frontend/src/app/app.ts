import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Article {
  id: number;
  name: string;
  price: number;
  in_stock: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>📱 Accessoires Téléphoniques</h1>

    <p><strong>Total articles :</strong> {{ articles.length }}</p>
    <p><strong>Disponibles :</strong> {{ availableCount }}</p>
    <p><strong>Total valeur stock :</strong> {{ totalValue }} €</p>

    <ul>
      <li *ngFor="let article of articles; trackBy: trackById">
        <b>{{ article.name }}</b> - {{ article.price }} €

        <span *ngIf="article.in_stock; else rupture">
          ✔ Disponible
        </span>

        <ng-template #rupture>
          ❌ Rupture
        </ng-template>

        <button (click)="deleteArticle(article.id)">
          Supprimer
        </button>
      </li>
    </ul>

    <hr>

    <button (click)="addArticle()">
      ➕ Ajouter Article Test
    </button>
  `
})
export class App implements OnInit {

  articles: Article[] = [];

  ngOnInit(): void {
    this.loadInitialData();
  }

  // =========================
  // INITIAL DATA
  // =========================
  private loadInitialData(): void {
    this.articles = [
      { id: 1, name: "Coque iPhone", price: 25, in_stock: true },
      { id: 2, name: "Chargeur rapide", price: 40, in_stock: true },
      { id: 3, name: "Écouteurs Bluetooth", price: 80, in_stock: false }
    ];
  }

  // =========================
  // GETTERS (calcul dynamique)
  // =========================
  get availableCount(): number {
    return this.articles.filter(a => a.in_stock).length;
  }

  get totalValue(): number {
    return this.articles
      .filter(a => a.in_stock)
      .reduce((sum, a) => sum + a.price, 0);
  }

  // =========================
  // ACTIONS
  // =========================
  addArticle(): void {
    const newArticle: Article = {
      id: this.articles.length + 1,
      name: "Nouvel accessoire",
      price: 50,
      in_stock: true
    };

    this.articles.push(newArticle);
  }

  deleteArticle(id: number): void {
    this.articles = this.articles.filter(a => a.id !== id);
  }

  // =========================
  // PERFORMANCE
  // =========================
  trackById(index: number, article: Article): number {
    return article.id;
  }
}
