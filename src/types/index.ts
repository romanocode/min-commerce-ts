
export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  onSale?: boolean; // opcional
  salePrice?: number; // opcional
}

export interface CartItem{
  //id: number;
  product: Product;
  quantity: number;
}