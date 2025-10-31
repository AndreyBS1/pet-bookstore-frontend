export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  condition: 'new' | 'used';
  image: string;
  description: string;
  year?: number;
}

export interface CartItem extends Book {
  quantity: number;
}
