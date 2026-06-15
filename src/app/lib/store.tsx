"use client";

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Pedido, ItemMenu, Cliente, Factura, ItemPedido } from './types';

interface RestaurantContextType {
  orders: Pedido[];
  activeOrders: Pedido[];
  clients: Cliente[];
  invoices: Factura[];
  menuItems: ItemMenu[];
  createOrder: (tableId: number, items: ItemPedido[], customerName?: string) => void;
  updateOrderStatus: (orderId: string, status: Pedido['status']) => void;
  addClient: (client: Cliente) => void;
  createInvoice: (invoice: Omit<Factura, 'id' | 'date'>) => void;
}

const MENU: ItemMenu[] = [
  { id: '1', name: 'Ribeye de Wagyu', price: 85, category: 'Principal' },
  { id: '2', name: 'Risotto de Trufa Negra', price: 42, category: 'Principal' },
  { id: '3', name: 'Bisque de Langosta', price: 24, category: 'Entrada' },
  { id: '4', name: 'Cabernet Sauvignon Reserva', price: 120, category: 'Vino' },
  { id: '5', name: 'Chardonnay Gran Selección', price: 95, category: 'Vino' },
  { id: '6', name: 'Fondant de Chocolate Belga', price: 18, category: 'Postre' },
  { id: '7', name: 'Ensalada de Burrata', price: 22, category: 'Entrada' },
  { id: '8', name: 'Salmón Glaseado', price: 38, category: 'Principal' },
];

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Pedido[]>([]);
  const [clients, setClients] = useState<Cliente[]>([
    { id: 'c1', name: 'Aurelio Smith', email: 'asmith@ejemplo.com', taxId: '20123456789', address: 'Calle Gourmet 123, Lima.' }
  ]);
  const [invoices, setInvoices] = useState<Factura[]>([]);

  const createOrder = useCallback((tableId: number, items: ItemPedido[], customerName?: string) => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder: Pedido = {
      id: `ped-${Date.now()}`,
      tableId,
      items,
      customerName,
      status: 'pending',
      timestamp: new Date(),
      total,
    };
    setOrders(prev => [newOrder, ...prev]);
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: Pedido['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  }, []);

  const addClient = useCallback((client: Cliente) => {
    setClients(prev => [...prev, client]);
  }, []);

  const createInvoice = useCallback((invoice: Omit<Factura, 'id' | 'date'>) => {
    const newInvoice: Factura = {
      ...invoice,
      id: `fac-${Date.now()}`,
      date: new Date(),
    };
    setInvoices(prev => [newInvoice, ...prev]);
    updateOrderStatus(invoice.orderId, 'delivered');
  }, [updateOrderStatus]);

  const activeOrders = orders.filter(o => o.status !== 'delivered');

  return (
    <RestaurantContext.Provider value={{
      orders,
      activeOrders,
      clients,
      invoices,
      menuItems: MENU,
      createOrder,
      updateOrderStatus,
      addClient,
      createInvoice
    }}>
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (!context) throw new Error('useRestaurant debe ser usado dentro de un RestaurantProvider');
  return context;
};
