export type TableStatus = 'available' | 'occupied' | 'reserved' | 'cleaning';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'Entrada' | 'Principal' | 'Postre' | 'Bebida' | 'Vino';
}

export interface OrderItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  tableId: number;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'delivered';
  timestamp: Date;
  customerName?: string;
  total: number;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  taxId: string;
  address: string;
}

export interface Invoice {
  id: string;
  orderId: string;
  clientId: string;
  type: 'boleta' | 'factura';
  total: number;
  date: Date;
}
