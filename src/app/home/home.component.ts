import { Component, ViewChild, ElementRef, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  categories: any[] = [];
  products: any[] = [];

  banners = [
    { image: 'assets/banners/banner1.jpg', alt: 'Banner 1' },
    { image: 'assets/banners/banner2.jpg', alt: 'Banner 2' },
    { image: 'assets/banners/banner3.jpg', alt: 'Banner 3' },
    { image: 'assets/banners/banner4.jpg', alt: 'Banner 4' },
  ];
  currentBanner = 0;
  bannerInterval: any;
  selectedCategory: any = this.categories[0];
  selectedCategoryProducts: any[] = [];
  filteredProducts: any[] = [];
  searchTerm: string = '';

  @ViewChild('categoryBar', { static: false })
  categoryBar!: ElementRef<HTMLDivElement>;

  constructor() {
    this.startSlideshow();
  }

  ngOnInit() {
    fetch('assets/data/product_categories.json')
      .then((res) => res.json())
      .then((data) => {
        this.categories = data.categories;
        // Flatten all products into a single array with categoryId
        this.products = data.products.flatMap((cat: any) =>
          cat.items.map((item: any) => ({
            ...item,
            categoryId: cat.categoryId,
          }))
        );
        // Set default selected category and products
        if (this.categories.length > 0) {
          this.selectedCategory = this.categories[0];
          this.selectedCategoryProducts = this.getProductsForCategory(
            this.selectedCategory.id
          );
          this.filteredProducts = [...this.selectedCategoryProducts];
        }
      });
  }

  startSlideshow() {
    this.bannerInterval = setInterval(() => {
      this.nextBanner();
    }, 4000);
  }

  stopSlideshow() {
    if (this.bannerInterval) {
      clearInterval(this.bannerInterval);
    }
  }

  nextBanner() {
    this.currentBanner = (this.currentBanner + 1) % this.banners.length;
  }

  prevBanner() {
    this.currentBanner =
      (this.currentBanner - 1 + this.banners.length) % this.banners.length;
  }

  goToBanner(index: number) {
    this.currentBanner = index;
  }

  selectCategory(category: any) {
    this.selectedCategory = category;
    this.selectedCategoryProducts = this.getProductsForCategory(category.id);
    this.applySearch();
  }

  isCategorySelected(category: any): boolean {
    return this.selectedCategory && this.selectedCategory.id === category.id;
  }

  onSearch(term: string) {
    this.searchTerm = term;
    this.applySearch();
  }

  applySearch() {
    if (!this.searchTerm) {
      this.filteredProducts = [...this.selectedCategoryProducts];
    } else {
      const lower = this.searchTerm.toLowerCase();
      this.filteredProducts = this.selectedCategoryProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(lower) ||
          (product.description &&
            product.description.toLowerCase().includes(lower))
      );
    }
  }

  getProductsForCategory(categoryId: number) {
    return this.products.filter((product) => product.categoryId === categoryId);
  }

  ngOnDestroy() {
    this.stopSlideshow();
  }

  scrollCategoryBar(direction: 'prev' | 'next') {
    if (!this.categoryBar) return;
    const bar = this.categoryBar.nativeElement;
    const scrollAmount = 120;
    if (direction === 'prev') {
      bar.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      bar.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }
}
