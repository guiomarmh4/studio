"use client";

import { useRestaurant } from '@/app/lib/store';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Printer, Download, Eye } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function HistoryPage() {
  const { invoices, clients } = useRestaurant();

  const handleExport = () => {
    if (invoices.length === 0) {
      toast({ title: "Sin datos", description: "No hay documentos para exportar.", variant: "destructive" });
      return;
    }
    
    const data = JSON.stringify(invoices, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `auditoria-sabores-peru-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    toast({ title: "Exportación exitosa", description: "El archivo de auditoría ha sido generado." });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-headline text-primary">Historial de Documentos Emitidos</h3>
        <div className="flex gap-2">
           <Button variant="outline" size="sm" className="border-border" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" /> Exportar Log de Auditoría
           </Button>
        </div>
      </div>

      <Card className="border-border bg-card">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID Doc</TableHead>
                <TableHead>Fecha y Hora</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Monto Total</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground italic">
                    El archivo de documentos está actualmente vacío.
                  </TableCell>
                </TableRow>
              ) : (
                invoices.map((inv) => {
                  const client = clients.find(c => c.id === inv.clientId);
                  return (
                    <TableRow key={inv.id}>
                      <TableCell className="font-mono text-xs text-muted-foreground">{inv.id}</TableCell>
                      <TableCell>{new Date(inv.date).toLocaleDateString()} {new Date(inv.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</TableCell>
                      <TableCell>{client?.name || 'Cliente Estándar'}</TableCell>
                      <TableCell>
                        <Badge variant={inv.type === 'factura' ? 'default' : 'secondary'} className={inv.type === 'factura' ? 'bg-accent text-white' : ''}>
                          {inv.type.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-bold">${inv.total.toFixed(2)}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                          <Printer className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
