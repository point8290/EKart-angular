export interface ItemDetail {
  id: number;
  name: string;
  price: number;
  stock: number;
  sku: string;
  description?: string;
  variants: Variant[];
  images: string[];
  specifications?: Specification[];
  reviews?: Review[];
  rating?: number;
}

export interface Variant {
  type: string;
  value: string;
  images: string[];
}

export interface Specification {
  name: string;
  value: string;
}

export interface Review {
  id: number;
  userName: string;
  rating: number;
  comment: string;
  date: Date;
  helpful: number;
  images?: string[];
}
