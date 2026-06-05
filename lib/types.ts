export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  badge?: "sale" | "new" | "hot";
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Category = "All" | "Electronics" | "Clothing" | "Home" | "Sports";
