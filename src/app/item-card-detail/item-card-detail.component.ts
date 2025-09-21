import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemDetail } from '../interfaces/item-detail.interface';
import { ProductService } from '../services/product.service';
import { ProductItem } from '../interfaces/product-interface';

@Component({
  selector: 'app-item-card-detail',
  templateUrl: './item-card-detail.component.html',
  styleUrls: ['./item-card-detail.component.scss'],
})
export class ItemCardDetailComponent implements OnInit {
  item!: ItemDetail;
  loading: boolean = true;
  error: string | null = null;
  product: ProductItem | null = null;
  selectedImageIndex: number = 0;
  selectedVariants: { [key: string]: string } = {};
  quantity: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit() {
    this.product = history.state?.product;
    this.route.params.subscribe((params) => {
      const { category, id } = params;
      if (!category || !id) {
        this.error = 'Invalid product URL';
        this.loading = false;
        return;
      }

      this.productService.getProductItemBySku(id).subscribe({
        next: (item) => {
          if (!item) {
            this.error = 'Product not found';
            this.loading = false;
            return;
          }
          this.item = item;
          this.loading = false;

          // Initialize selected variants with first option of each type
          if (this.product && this.product.variants) {
            this.product.variants.forEach((variant) => {
              if (!this.selectedVariants[variant.type]) {
                this.selectedVariants[variant.type] = variant.value;
              }
            });
          }
        },
        error: (err) => {
          this.error = err.message || 'Error loading product details';
          this.loading = false;
          // Try to extract the error message from the error chain
          if (err.error?.message) {
            this.error = err.error.message;
          } else if (typeof err === 'string') {
            this.error = err;
          }
          console.error('Error loading product:', err);
        },
      });
    });
  }

  selectImage(index: number): void {
    this.selectedImageIndex = index;
  }

  selectVariant(type: string, value: string): void {
    this.selectedVariants[type] = value;
  }

  isVariantSelected(type: string, value: string): boolean {
    return this.selectedVariants[type] === value;
  }

  updateQuantity(change: number): void {
    const newQuantity = this.quantity + change;
    if (newQuantity >= 1 && newQuantity <= this.item.stock) {
      this.quantity = newQuantity;
    }
  }

  addToCart(): void {
    // TODO: Implement cart functionality
    console.log('Adding to cart:', {
      item: this.item,
      variants: this.selectedVariants,
      quantity: this.quantity,
    });
  }

  buyNow(): void {
    // TODO: Implement buy now functionality
    console.log('Buying now:', {
      item: this.item,
      variants: this.selectedVariants,
      quantity: this.quantity,
    });
  }

  getAverageRating(): number {
    if (!this.item.reviews || this.item.reviews.length === 0) return 0;
    const sum = this.item.reviews.reduce(
      (acc, review) => acc + review.rating,
      0
    );
    return sum / this.item.reviews.length;
  }
}
