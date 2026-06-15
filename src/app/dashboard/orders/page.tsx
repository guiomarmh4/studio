"use client";

import { useState } from 'react';
import { useRestaurant } from '@/app/lib/store';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Minus, Send, Sparkles, Utensils } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { suggestMenuItemPairings } from '@/ai/flows/suggest-menu-item-pairings';
import { cn } from '@/lib/utils';

const MESAS = Array.from({ length: 12 }, (_, i) => i + 1);

export default function OrdersPage() {
  const { menuItems, createOrder, activeOrders } = useRestaurant();
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [currentCart, setCurrentCart] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<{ complementary: string[], reasoning: string } | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const getTableStatus = (id: number) => {
    return activeOrders.some(o => o.tableId === id) ? 'ocupada' : 'disponible';
  };

  const addToCart = (id: string) => {
    setCurrentCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCurrentCart(prev => {
      const next = { ...prev };
      if (next[id] > 1) next[id]--;
      else delete next[id];
      return next;
    });
  };

  const cartItems = Object.entries(currentCart).map(([id, qty]) => {
    const item = menuItems.find(m => m.id === id)!;
    return { ...item, quantity: qty };
  });

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSendToKitchen = () => {
    if (!selectedTable || cartItems.length === 0) return;
    createOrder(selectedTable, cartItems, customerName);
    toast({
      title: "Pedido Enviado",
      description: `El pedido para la Mesa ${selectedTable} ha sido enviado a la cocina.`,
    });
    setCurrentCart({});
    setSelectedTable(null);
    setCustomerName('');
    setAiSuggestions(null);
  };

  const fetchAiPairings = async () => {
    if (cartItems.length === 0) {
      toast({ title: "Carrito vacío", description: "Agrega platos para recibir sugerencias de la IA." });
      return;
    }
    setIsAiLoading(true);
    try {
      const res = await suggestMenuItemPairings({ orderItems: cartItems.map(i => i.name) });
      setAiSuggestions({ complementary: res.complementaryItems, reasoning: res.reasoning });
    } catch (err) {
      toast({ title: "Error de IA", description: "No se pudieron obtener sugerencias en este momento.", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
      {/* Mapa de Mesas */}
      <div className="lg:col-span-2 space-y-6">
        <h3 className="text-2xl font-headline text-primary">Mapa de Salón: Área Principal</h3>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
          {MESAS.map(id => {
            const status = getTableStatus(id);
            return (
              <button
                key={id}
                onClick={() => setSelectedTable(id)}
                className={cn(
                  "h-24 rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-200 shadow-sm",
                  selectedTable === id ? "border-primary bg-primary/10 shadow-primary/20 scale-105" : 
                  status === 'ocupada' ? "border-accent bg-accent/5 opacity-50 cursor-not-allowed" : "border-border hover:border-muted-foreground"
                )}
                disabled={status === 'ocupada'}
              >
                <span className="text-xl font-bold">{id}</span>
                <span className="text-xs uppercase tracking-widest font-bold opacity-70">
                  {status}
                </span>
              </button>
            );
          })}
        </div>

        {selectedTable && (
          <Card className="border-border bg-card/50">
            <CardHeader>
              <CardTitle className="text-lg font-headline">Menú Digital Gastronómico</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {menuItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/20 border border-border">
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-primary font-bold">${item.price}</p>
                    </div>
                    <Button size="icon" variant="outline" onClick={() => addToCart(item.id)}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Panel Lateral del Pedido */}
      <div className="space-y-6">
        <Card className="h-full border-border bg-card sticky top-0">
          <CardHeader className="border-b border-border">
            <CardTitle className="font-headline text-primary flex items-center justify-between">
              Detalles del Pedido
              {selectedTable && <Badge variant="outline" className="border-primary text-primary">MESA-{selectedTable}</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex flex-col h-[calc(100vh-16rem)]">
            <div className="flex-1 overflow-auto p-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-2 opacity-50">
                  <Utensils className="w-12 h-12" />
                  <p>Carrito vacío. Seleccione mesa y platos.</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">${item.price} c/u</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => removeFromCart(item.id)}>
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="font-bold w-4 text-center">{item.quantity}</span>
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => addToCart(item.id)}>
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
               <div className="p-4 bg-muted/20 border-t border-border space-y-4">
                  <Button 
                    className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80 flex items-center gap-2"
                    onClick={fetchAiPairings}
                    disabled={isAiLoading}
                  >
                    <Sparkles className="w-4 h-4" /> {isAiLoading ? 'Analizando maridajes...' : 'Asistente Sommelier IA'}
                  </Button>

                  {aiSuggestions && (
                    <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg text-sm">
                      <p className="font-bold text-primary mb-1">Recomendación Gourmet:</p>
                      <p className="text-xs mb-2 italic">"{aiSuggestions.reasoning}"</p>
                      <div className="flex flex-wrap gap-2">
                        {aiSuggestions.complementary.map(item => (
                          <Badge key={item} variant="secondary" className="text-[10px] bg-primary/20">{item}</Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Input 
                      placeholder="Nombre del Invitado (Opcional)" 
                      value={customerName} 
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="bg-background border-border"
                    />
                    <div className="flex justify-between items-center py-2 border-t border-border mt-2">
                      <span className="text-sm font-bold uppercase tracking-widest opacity-70">Total a Pagar</span>
                      <span className="text-2xl font-bold text-primary">${cartTotal.toFixed(2)}</span>
                    </div>
                    <Button 
                      className="w-full bg-accent hover:bg-accent/80 text-white font-bold h-12"
                      onClick={handleSendToKitchen}
                    >
                      <Send className="w-4 h-4 mr-2" /> DESPACHAR A COCINA
                    </Button>
                  </div>
               </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
