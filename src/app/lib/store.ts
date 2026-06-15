"use client";

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Order, MenuItem, Client, Invoice, OrderItem } from './types';

interface RestaurantContextType {
  orders: Order[];
  activeOrders: Order[];
  clients: Client[];
  invoices: Invoice[];
  menuItems: MenuItem[];
  createOrder: (tableId: number, items: OrderItem[], customerName?: string) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  addClient: (client: Client) => void;
  createInvoice: (invoice: Omit<Invoice, 'id' | 'date'>) => void;
}

const MENU: MenuItem[] = [
  { id: '1', name: 'Wagyu Ribeye', price: 85, category: 'Main' },
  { id: '2', name: 'Truffle Risotto', price: 42, category: 'Main' },
  { id: '3', name: 'Lobster Bisque', price: 24, category: 'Appetizer' },
  { id: '4', name: 'Cabernet Sauvignon', price: 120, category: 'Wine' },
  { id: '5', name: 'Chardonnay Reserve', price: 95, category: 'Wine' },
  { id: '6', name: 'Chocolate Fondant', price: 18, category: 'Dessert' },
];

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [clients, setClients] = useState<Client[]>([
    { id: 'c1', name: 'Aurelio Smith', email: 'asmith@example.com', taxId: '20123456789', address: '123 Gourmet St.' }
  ]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const createOrder = useCallback((tableId: number, items: OrderItem[], customerName?: string) => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      tableId,
      items,
      customerName,
      status: 'pending',
      timestamp: new Date(),
      total,
    };
    setOrders(prev => [newOrder, ...prev]);
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  }, []);

  const addClient = useCallback((client: Client) => {
    setClients(prev => [...prev, client]);
  }, []);

  const createInvoice = useCallback((invoice: Omit<Invoice, 'id' | 'date'>) => {
    const newInvoice: Invoice = {
      ...invoice,
      id: `inv-${Date.now()}`,
      date: new Date(),
    };
    setInvoices(prev => [newInvoice, ...prev]);
  }, []);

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
  if (!context) throw new Error('useRestaurant must be used within a RestaurantProvider');
  return context;
};