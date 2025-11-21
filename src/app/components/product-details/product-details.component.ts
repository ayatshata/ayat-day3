import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  template: `

    <div *ngIf="!product()" style="display:flex; align-items:center; justify-content:center; height:100px;">
      <div style="width:30px; height:30px; border:4px solid rgba(59, 206, 246, 1); border-top-color: transparent; border-radius:50%; animation: spin 1s linear infinite;"></div>
      <span style="margin-left:10px;">Loading product...</span>
    </div>

    <div *ngIf="product() as p">
      <h2>{{ p.title }}</h2>
      <img [src]="p.thumbnail || p.images[0]" style="width:100%; max-width:400px;"/>
      <p>Price: {{ p.price | currency:'USD' }}</p>
      <p>Stock: {{ p.stock ?? 'N/A' }}</p>
      <p>{{ p.description }}</p>
    </div>
  `,
  styles: [`
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `]
})
export class ProductDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(ProductService);


  product = signal<Product | null>(null);

  async ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const prod = await this.service.fetchProductById(id);
    this.product.set(prod);
  }
}
