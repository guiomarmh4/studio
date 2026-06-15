"use client";

import { useRestaurant } from '@/app/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Utensils, Clock, Receipt, TrendingUp } from 'lucide-react';

export default function DashboardOverview() {
  const { activeOrders, invoices } = useRestaurant();
  
  const stats = [
    { name: 'Pedidos Activos', value: activeOrders.length, icon: Utensils, color: 'text-primary' },
    { name: 'Tiempo Promedio', value: '18m', icon: Clock, color: 'text-blue-400' },
    { name: 'Ventas de Hoy', value: `$${invoices.length * 150 + (activeOrders.length * 45)}`, icon: TrendingUp, color: 'text-emerald-400' },
    { name: 'Docs Emitidos', value: invoices.length, icon: Receipt, color: 'text-accent' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="bg-card border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.name}
              </CardTitle>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="font-headline text-primary">Flujo de Actividad en Vivo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {activeOrders.length === 0 ? (
                <p className="text-muted-foreground text-center py-12 italic">No se registra movimiento activo en el restaurante.</p>
              ) : (
                activeOrders.map((order) => (
                  <div key={order.id} className="flex items-center gap-4 p-4 rounded-lg bg-muted/20 border border-border/50">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {order.tableId}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold">Mesa {order.tableId} - {order.customerName || 'Cliente sin nombre'}</p>
                      <p className="text-sm text-muted-foreground">{order.items.length} ítems pedidos • {order.status === 'pending' ? 'Pendiente' : order.status === 'preparing' ? 'Preparando' : 'Listo'}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">${order.total}</p>
                      <p className="text-xs text-muted-foreground">{new Date(order.timestamp).toLocaleTimeString()}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="font-headline text-primary">Eficiencia del Servicio</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Preparación de Cocina</span>
                <span>85%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '85%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Rotación de Mesas</span>
                <span>72%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-accent" style={{ width: '72%' }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
