export type Product = {
  id: string; name: string; category: string; price: number; originalPrice?: number;
  rating: number; reviews: number; badge?: string; description: string;
  image: string; colors: string[]; features: string[]; stock: number;
};
