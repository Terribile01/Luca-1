export interface Pizza {
  id: string;
  name: string;
  ingredients: string;
  price: number;
  category: 'rosse' | 'bianche';
  tags?: string[];
  spicy?: boolean;
  vegetarian?: boolean;
}

export interface CartItem {
  pizza: Pizza;
  quantity: number;
  notes?: string;
}

export interface OrderDetails {
  customerName: string;
  pickupTime: string;
  paymentMethod: string;
  notes?: string;
}
