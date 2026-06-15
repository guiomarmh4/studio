import Link from 'next/link';
import { ChefHat, Receipt, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-12">
      <div className="text-center space-y-4 max-w-4xl">
        <h1 className="text-6xl md:text-7xl font-headline text-primary tracking-tighter font-bold">Grupo sabores del Peru-connect</h1>
        <p className="text-xl text-muted-foreground font-body max-w-lg mx-auto">
          El sistema operativo definitivo para restaurantes de alta gama. Gestión impecable entre servicio, cocina y contabilidad.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* Sección de Gestión de Pedidos */}
        <Card className="group border-primary/20 hover:border-primary transition-all duration-500 bg-card/40 backdrop-blur-sm">
          <CardHeader>
            <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <ChefHat className="w-8 h-8" />
            </div>
            <CardTitle className="text-2xl font-headline">Gestión de Pedidos</CardTitle>
            <CardDescription>Control de mesas en tiempo real y flujo inteligente hacia la cocina.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm text-muted-foreground mb-8">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Mapa interactivo de mesas y estados</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Registro digital con asistente de maridaje IA</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Sincronización instantánea con KDS de cocina</li>
            </ul>
            <Button asChild className="w-full bg-primary hover:bg-primary/80 text-primary-foreground font-bold h-12">
              <Link href="/dashboard/orders">
                Iniciar Servicio <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Sección de Módulo de Facturación */}
        <Card className="group border-accent/20 hover:border-accent transition-all duration-500 bg-card/40 backdrop-blur-sm">
          <CardHeader>
            <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4 group-hover:bg-accent group-hover:text-white transition-colors">
              <Receipt className="w-8 h-8" />
            </div>
            <CardTitle className="text-2xl font-headline">Módulo de Facturación</CardTitle>
            <CardDescription>Facturación electrónica, bases de datos de clientes y auditoría digital.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm text-muted-foreground mb-8">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Emisión instantánea de Boletas y Facturas</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Base de datos de clientes corporativos</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Descarga de logs de auditoría histórica</li>
            </ul>
            <Button asChild variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-white font-bold h-12">
              <Link href="/dashboard/billing">
                Área Administrativa <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-6 pt-12">
         <Button variant="link" className="text-muted-foreground hover:text-primary text-xs uppercase tracking-widest">
            Documentación Técnica
         </Button>
         <Button variant="link" className="text-muted-foreground hover:text-primary text-xs uppercase tracking-widest">
            Soporte Premium 24/7
         </Button>
      </div>
    </div>
  );
}
