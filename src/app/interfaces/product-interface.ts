export interface ProductVariant {
  type: string;
  value: string;
  images: string[];
}

export interface ProductItem {
  sku: string;
  name: string;
  price: number;
  stock: number;
  variants: ProductVariant[];
  images: string[];
}

export interface Product {
  id: number;
  name: string;
  image: string;
  imagePath: string;
  product_item: ProductItem[];
}

export interface ProductVariant {
  type: string;
  value: string;
  images: string[];
}
