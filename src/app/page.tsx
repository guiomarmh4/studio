import Link from 'next/link';
import { ChefHat, Receipt, LayoutDashboard, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-12">
      <div className="text-center space-y-4 max-w-2xl">
        <h1 className="text-6xl font-headline text-primary tracking-tight">GastroConnect</h1>
        <p className="text-xl text-muted-foreground font-body">
          Un sistema operativo sofisticado para entornos culinarios de alta gama. Conecta sin fricciones el servicio, la cocina y la contabilidad.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        <Card className="group border-primary/20 hover:border-primary transition-all duration-300">
          <CardHeader>
            <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
              <ChefHat className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-headline">Gestión de Pedidos</CardTitle>
            <CardDescription>Registro digital en tiempo real, selección de mesas y flujo directo a cocina.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Selección de mesa y seguimiento de estado</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Registro de pedidos digital multi-ítem</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Sincronización instantánea con el tablero de cocina</li>
            </ul>
            <Button asChild className="w-full bg-primary hover:bg-primary/80 text-primary-foreground font-bold">
              <Link href="/dashboard/orders">
                Entrar a Vista de Servicio <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="group border-accent/20 hover:border-accent transition-all duration-300">
          <CardHeader>
            <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4">
              <Receipt className="w-8 h-8 text-accent" />
            </div>
            <CardTitle className="text-2xl font-headline">Centro de Facturación</CardTitle>
            <CardDescription>Facturación electrónica, gestión de datos de clientes y auditoría histórica.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Generación automatizada de Boletas y Facturas</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Hub centralizado de información de clientes</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Auditoría completa de historial de documentos</li>
            </ul>
            <Button asChild variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-white font-bold">
              <Link href="/dashboard/billing">
                Entrar a Facturación <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4">
         <Button variant="ghost" className="text-muted-foreground hover:text-primary">
            Despliegue: gastroconnect.app
         </Button>
         <Button variant="ghost" className="text-muted-foreground hover:text-primary">
            Repositorio: github.com/gastroconnect/core
         </Button>
      </div>
    </div>
  );
}
