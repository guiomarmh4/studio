"use client";

import { RestaurantProvider } from '@/app/lib/store';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Utensils, 
  ChefHat, 
  Receipt, 
  History, 
  Users, 
  LogOut,
  Bell,
  Home
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const MENU_NAVEGACION = [
  { name: 'Resumen', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Pedidos', href: '/dashboard/orders', icon: Utensils },
  { name: 'Cocina', href: '/dashboard/kitchen', icon: ChefHat },
  { name: 'Facturación', href: '/dashboard/billing', icon: Receipt },
  { name: 'Historial', href: '/dashboard/history', icon: History },
  { name: 'Clientes', href: '/dashboard/clients', icon: Users },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <RestaurantProvider>
      <div className="flex h-screen bg-background overflow-hidden">
        {/* Barra Lateral */}
        <aside className="w-64 border-r border-border bg-card flex flex-col shadow-xl">
          <div className="p-6">
            <Link href="/" className="flex flex-col gap-1">
              <span className="text-lg font-headline text-primary font-bold tracking-tighter leading-tight">Grupo sabores del Peru-connect</span>
            </Link>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            {MENU_NAVEGACION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-md text-sm transition-all font-medium",
                  pathname === item.href 
                    ? "bg-primary/10 text-primary shadow-sm" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-border mt-auto">
             <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
                <Avatar className="h-9 w-9 border-2 border-primary">
                  <AvatarImage src="https://picsum.photos/seed/maitre/100/100" />
                  <AvatarFallback>JV</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">Julián V.</p>
                  <p className="text-xs text-muted-foreground truncate">Maitre d'Hôtel</p>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive transition-colors">
                  <LogOut className="w-4 h-4" />
                </Button>
             </div>
          </div>
        </aside>

        {/* Contenido Principal */}
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 border-b border-border bg-card flex items-center justify-between px-8 z-20">
            <div className="flex items-center gap-6">
              <Button asChild variant="outline" size="sm" className="hidden md:flex items-center gap-2 border-primary/30 text-primary hover:bg-primary/10">
                <Link href="/">
                  <Home className="w-4 h-4" />
                  Volver al Inicio
                </Link>
              </Button>
              <div className="h-6 w-px bg-border hidden md:block" />
              <h2 className="text-xl font-headline text-primary font-bold">
                {MENU_NAVEGACION.find(item => item.href === pathname)?.name || 'Panel de Gestión'}
              </h2>
            </div>
            
            <div className="flex items-center gap-4">
               <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-card" />
               </Button>
               <div className="h-8 w-px bg-border" />
               <span className="text-sm text-muted-foreground font-medium uppercase tracking-widest text-[10px]">Servicio Sección A</span>
            </div>
          </header>
          
          <main className="flex-1 overflow-auto p-8 relative bg-[#1c1a19]">
            {children}
          </main>
        </div>
      </div>
    </RestaurantProvider>
  );
}
