"use client";

import { useState } from 'react';
import { useRestaurant } from '@/app/lib/store';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Receipt, FileText, UserPlus, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function BillingPage() {
  const { orders, clients, createInvoice } = useRestaurant();
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [invoiceType, setInvoiceType] = useState<'boleta' | 'factura'>('boleta');

  const pendingBilling = orders.filter(o => o.status === 'delivered');
  const currentOrder = orders.find(o => o.id === selectedOrder);

  const handleGenerate = () => {
    if (!selectedOrder) return;
    if (invoiceType === 'factura' && !selectedClient) {
      toast({ title: "Cliente Requerido", description: "Seleccione un cliente para generar la Factura.", variant: "destructive" });
      return;
    }

    createInvoice({
      orderId: selectedOrder,
      clientId: selectedClient || 'anonymous',
      type: invoiceType,
      total: currentOrder?.total || 0,
    });

    toast({ title: "Documento Generado", description: `${invoiceType.toUpperCase()} creada con éxito.` });
    setSelectedOrder(null);
    setSelectedClient(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <h3 className="text-2xl font-headline text-primary">Cumplimiento Pendiente</h3>
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Seleccionar Pedido Entregado</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mesa</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingBilling.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-muted-foreground italic">
                      No hay pedidos entregados esperando facturación.
                    </TableCell>
                  </TableRow>
                ) : (
                  pendingBilling.map((order) => (
                    <TableRow 
                      key={order.id} 
                      className={cn("cursor-pointer transition-colors", selectedOrder === order.id ? "bg-primary/10" : "")}
                      onClick={() => setSelectedOrder(order.id)}
                    >
                      <TableCell className="font-bold">{order.tableId}</TableCell>
                      <TableCell>{order.customerName || 'Caminante'}</TableCell>
                      <TableCell className="font-bold text-primary">${order.total}</TableCell>
                      <TableCell>
                        {selectedOrder === order.id && <Check className="w-4 h-4 text-primary" />}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-headline text-accent">Configuración de Documento</h3>
        <Card className="border-border bg-card">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-4">
              <label className="text-sm font-bold uppercase tracking-widest opacity-70">Tipo de Documento</label>
              <div className="flex gap-4">
                <Button 
                  variant={invoiceType === 'boleta' ? 'default' : 'outline'}
                  className={cn("flex-1", invoiceType === 'boleta' ? "bg-primary text-primary-foreground" : "")}
                  onClick={() => setInvoiceType('boleta')}
                >
                  <Receipt className="w-4 h-4 mr-2" /> Boleta
                </Button>
                <Button 
                  variant={invoiceType === 'factura' ? 'default' : 'outline'}
                  className={cn("flex-1", invoiceType === 'factura' ? "bg-accent text-white border-accent" : "border-accent text-accent")}
                  onClick={() => setInvoiceType('factura')}
                >
                  <FileText className="w-4 h-4 mr-2" /> Factura
                </Button>
              </div>
            </div>

            {invoiceType === 'factura' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold uppercase tracking-widest opacity-70">Asociar Cliente</label>
                  <Button variant="link" className="text-accent p-0 h-auto text-xs">
                    <UserPlus className="w-3 h-3 mr-1" /> Registrar Nuevo
                  </Button>
                </div>
                <Select onValueChange={setSelectedClient}>
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue placeholder="Buscar cliente registrado..." />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map(client => (
                      <SelectItem key={client.id} value={client.id}>{client.name} ({client.taxId})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="pt-6 border-t border-border space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground uppercase">Subtotal</span>
                <span>${(currentOrder?.total || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground uppercase">Impuestos (18%)</span>
                <span>${((currentOrder?.total || 0) * 0.18).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold">
                <span className="text-primary">Total a Pagar</span>
                <span className="text-primary">${((currentOrder?.total || 0) * 1.18).toFixed(2)}</span>
              </div>
              <Button 
                className={cn(
                  "w-full h-12 font-bold",
                  invoiceType === 'factura' ? "bg-accent hover:bg-accent/80 text-white" : "bg-primary hover:bg-primary/80 text-primary-foreground"
                )}
                disabled={!selectedOrder}
                onClick={handleGenerate}
              >
                FINALIZAR E IMPRIMIR {invoiceType.toUpperCase()}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
