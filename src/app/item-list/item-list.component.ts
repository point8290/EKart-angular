import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ProductItem } from '../interfaces/product-interface';

@Component({
  selector: 'app-item-list',
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.scss'],
})
export class ItemListComponent {
  items: ProductItem[] = [];
  cart: ProductItem[] = [];

  currentCategory: string = '';

  constructor(private router: Router) {
    this.items = history.state?.product?.product_item;
    this.currentCategory = history.state?.product?.name || '';
    console.log(this.items);
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
    }
  }

  onAddToCart(product: ProductItem): void {
    this.cart.push(product);
    localStorage.setItem('cart', JSON.stringify(this.cart));

    // Show a toast or notification
    this.showNotification(`${product.name} added to cart!`);
  }

  onBuyNow(product: ProductItem): void {
    // Add to cart first
    this.cart.push(product);
    localStorage.setItem('cart', JSON.stringify(this.cart));

    // Navigate to checkout with this product
    this.router.navigate(['/checkout'], {
      state: { products: [product] },
    });
  }

  private showNotification(message: string): void {
    // You can implement this method to show notifications
    // For now, just console.log
    console.log(message);
  }
}
