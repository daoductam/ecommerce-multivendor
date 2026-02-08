import { Seller } from "./SellerTypes";

export interface Product {
  id?: number;
  title: string;
  description: string;
  mrpPrice: number;
  sellingPrice: number;
  discountPercent: number;
  quantity: number;
  color: string;
  images: string[];
  numRatings?: number;
  reviews?: Review[];
  category?: Category;
  seller?: Seller;
  createdAt?: Date;
  sizes: string;
  inStock: boolean;
}

export interface Category {
  id?: number; // Optional since id is auto-generated
  name: string;
  categoryId: string;
  parentCategory?: Category; // Optional since a category might not have a parent
  level: number;
}

export interface Review {
  id: number;
  reviewText: string;
  rating: number;
  user: any; // Using any for now to avoid circular dependency or import issues if UserTypes is complicated
  product: Product;
  createdAt: string;
  images: string[];
}
