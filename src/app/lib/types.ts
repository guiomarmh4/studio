export type EstadoMesa = 'disponible' | 'ocupada' | 'reservada' | 'limpieza';

export interface ItemMenu {
  id: string;
  name: string;
  price: number;
  category: 'Entrada' | 'Principal' | 'Postre' | 'Bebida' | 'Vino';
}

export interface ItemPedido extends ItemMenu {
  quantity: number;
}

export interface Pedido {
  id: string;
  tableId: number;
  items: ItemPedido[];
  status: 'pending' | 'preparing' | 'ready' | 'delivered';
  timestamp: Date;
  customerName?: string;
  total: number;
}

export interface Cliente {
  id: string;
  name: string;
  email: string;
  taxId: string;
  address: string;
}

export interface Factura {
  id: string;
  orderId: string;
  clientId: string;
  type: 'boleta' | 'factura';
  total: number;
  date: Date;
}
