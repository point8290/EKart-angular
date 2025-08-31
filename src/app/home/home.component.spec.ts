import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { HeaderComponent } from '../header/header.component';
import { ProductListComponent } from '../product-list/product-list.component';
import { MatIconModule } from '@angular/material/icon';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HomeComponent, HeaderComponent, ProductListComponent],
      imports: [MatIconModule],
      schemas: [NO_ERRORS_SCHEMA],
    });
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    // Provide mock data for categories and products
    component.categories = [
      { id: 1, name: 'Cat1' },
      { id: 2, name: 'Cat2' },
    ];
    component.products = [
      { name: 'Apple', description: 'Red fruit', categoryId: 1 },
      { name: 'Banana', description: 'Yellow fruit', categoryId: 1 },
      { name: 'Carrot', description: 'Orange veg', categoryId: 2 },
    ];
    component.selectedCategory = component.categories[0];
    component.selectedCategoryProducts = component.getProductsForCategory(1);
    component.filteredProducts = [...component.selectedCategoryProducts];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start with first banner', () => {
    expect(component.currentBanner).toBe(0);
  });

  it('should go to next and previous banner', () => {
    component.nextBanner();
    expect(component.currentBanner).toBe(1);
    component.prevBanner();
    expect(component.currentBanner).toBe(0);
  });

  it('should go to a specific banner', () => {
    component.goToBanner(2);
    expect(component.currentBanner).toBe(2);
  });

  it('should select a category and update products', () => {
    component.selectCategory(component.categories[1]);
    expect(component.selectedCategory).toEqual(component.categories[1]);
    expect(component.selectedCategoryProducts.length).toBe(1);
    expect(component.selectedCategoryProducts[0].name).toBe('Carrot');
  });

  it('should filter products by search term', () => {
    component.selectCategory(component.categories[0]);
    component.onSearch('apple');
    expect(component.filteredProducts.length).toBe(1);
    expect(component.filteredProducts[0].name).toBe('Apple');
    component.onSearch('fruit');
    expect(component.filteredProducts.length).toBe(2);
    component.onSearch('');
    expect(component.filteredProducts.length).toBe(2);
  });

  it('should return true for selected category', () => {
    expect(component.isCategorySelected(component.categories[0])).toBeTrue();
    expect(component.isCategorySelected(component.categories[1])).toBeFalse();
  });

  it('should clear interval on destroy', () => {
    spyOn(window, 'clearInterval');
    component.bannerInterval = 123;
    component.ngOnDestroy();
    expect(clearInterval).toHaveBeenCalledWith(123);
  });

  it('should scroll category bar left and right', () => {
    const scrollBySpy = jasmine.createSpy('scrollBy');
    component.categoryBar = { nativeElement: { scrollBy: scrollBySpy } } as any;
    component.scrollCategoryBar('prev');
    expect(scrollBySpy).toHaveBeenCalledWith({
      left: -120,
      behavior: 'smooth',
    });
    component.scrollCategoryBar('next');
    expect(scrollBySpy).toHaveBeenCalledWith({ left: 120, behavior: 'smooth' });
  });

  it('should do nothing if categoryBar is not set', () => {
    component.categoryBar = undefined!;
    expect(() => component.scrollCategoryBar('prev')).not.toThrow();
  });
});
