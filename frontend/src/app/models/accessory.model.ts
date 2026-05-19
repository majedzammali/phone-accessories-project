import { Brand } from './brand.model';
import { Category } from './category.model';

export interface Accessory {
  id?: number;
  name: string;
  price: number;
  stock: number;
  type?: string;
  description?: string;
  imageUrl?: string;
  brand: Brand;
  category: Category;
}