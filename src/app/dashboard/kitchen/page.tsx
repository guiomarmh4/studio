"use client";

import { useRestaurant } from '@/app/lib/store';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ChefHat, Clock } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function KitchenPage() {
  const { activeOrders, updateOrderStatus } = useRestaurant();
  
  const kitchenOrders = activeOrders.filter(o => o.status !== 'delivered');

  const handleStatusChange = (orderId: string, currentStatus: string) => {
    let next: 'pending' | 'preparing' | 'ready' | 'delivered' = 'pending';
    if (currentStatus === 'pending') next = 'preparing';
    else if (currentStatus === 'preparing') next = 'ready';
    else if (currentStatus === 'ready') next = 'delivered';

    updateOrderStatus(orderId, next);
    
    if (next === 'delivered') {
      toast({ title: "Pedido Completado", description: "El pedido ha sido movido al historial." });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-headline text-primary flex items-center gap-3">
          <ChefHat className="w-8 h-8" /> Flujo de Cocina Activo
        </h3>
        <Badge variant="outline" className="text-accent border-accent px-4 py-1">
          {kitchenOrders.length} PEDIDOS EN VIVO
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {kitchenOrders.length === 0 ? (
          <div className="col-span-full h-96 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-2xl opacity-40">
            <ChefHat className="w-16 h-16 mb-4" />
            <p className="text-xl font-headline">La cocina está despejada. Esperando nuevos pedidos.</p>
          </div>
        ) : (
          kitchenOrders.map((order) => (
            <Card key={order.id} className={cn(
              "border-l-4 transition-all duration-300",
              order.status === 'pending' ? "border-l-accent animate-pulse" :
              order.status === 'preparing' ? "border-l-primary" : "border-l-emerald-500"
            )}>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl font-bold">Mesa {order.tableId}</CardTitle>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{order.customerName || 'Pedido Estándar'}</p>
                  </div>
                  <Badge className={cn(
                    "font-bold",
                    order.status === 'pending' ? "bg-accent text-white" :
                    order.status === 'preparing' ? "bg-primary text-primary-foreground" : "bg-emerald-500 text-white"
                  )}>
                    {order.status === 'pending' ? 'PENDIENTE' : order.status === 'preparing' ? 'PREPARANDO' : 'LISTO'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="py-4">
                <ul className="space-y-2">
                  {order.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center text-sm">
                      <span className="font-medium">
                        <span className="text-primary font-bold mr-2">{item.quantity}x</span>
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-4 border-t border-border/50 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground w-full">
                  <Clock className="w-3 h-3" /> Recibido {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
                <Button 
                  className="w-full bg-primary hover:bg-primary/80 text-primary-foreground font-bold"
                  onClick={() => handleStatusChange(order.id, order.status)}
                >
                  {order.status === 'pending' && 'TOMAR PEDIDO'}
                  {order.status === 'preparing' && 'MARCAR COMO LISTO'}
                  {order.status === 'ready' && 'CONFIRMAR ENTREGA'}
                  <CheckCircle className="ml-2 w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
