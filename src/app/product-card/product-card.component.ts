import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent {
  @Input() product: any;

  constructor(private router: Router) {}

  goToItemList() {
    if (this.product && this.product.id) {
      this.router.navigate([`/product/${this.product.name}`], {
        state: { product: this.product },
      });
    }
  }
}
