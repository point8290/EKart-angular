import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { ProductItem } from '../interfaces/product-interface';

@Component({
  selector: 'app-item-card',
  templateUrl: './item-card.component.html',
  styleUrls: ['./item-card.component.scss'],
})
export class ItemCardComponent {
  @Input() item!: ProductItem;
  @Input() category!: string;
  @Output() addToCartClicked = new EventEmitter<ProductItem>();
  @Output() buyNowClicked = new EventEmitter<ProductItem>();

  constructor(private router: Router) {}

  onAddToCart(): void {
    if (this.item && this.item.stock > 0) {
      this.addToCartClicked.emit(this.item);
    }
  }

  onBuyNow(): void {
    if (this.item && this.item.stock > 0) {
      this.buyNowClicked.emit(this.item);
    }
  }

  viewDetails(): void {
    this.router.navigate(['/product', this.category, this.item.sku], {
      state: { product: this.item },
    });
  }
}
