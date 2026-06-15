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
          A sophisticated operating system for premium culinary environments. Seamlessly bridge the gap between service, kitchen, and accounting.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        <Card className="group border-primary/20 hover:border-primary transition-all duration-300">
          <CardHeader>
            <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
              <ChefHat className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-headline">Prototype 1: Order Management</CardTitle>
            <CardDescription>Real-time digital registry, table selection, and direct kitchen stream.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Table selection & status tracking</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Multi-item digital order registry</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Instant kitchen dashboard sync</li>
            </ul>
            <Button asChild className="w-full bg-primary hover:bg-primary/80 text-primary-foreground font-bold">
              <Link href="/dashboard/orders">
                Enter Service View <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="group border-accent/20 hover:border-accent transition-all duration-300">
          <CardHeader>
            <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4">
              <Receipt className="w-8 h-8 text-accent" />
            </div>
            <CardTitle className="text-2xl font-headline">Prototype 2: Billing Hub</CardTitle>
            <CardDescription>Electronic invoicing, client data management, and history audit.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground mb-6">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Automated Boleta & Factura generation</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Centralized client information hub</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Comprehensive document history audit</li>
            </ul>
            <Button asChild variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-white font-bold">
              <Link href="/dashboard/billing">
                Enter Billing Hub <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4">
         <Button variant="ghost" className="text-muted-foreground hover:text-primary">
            Deployment: gastroconnect.app
         </Button>
         <Button variant="ghost" className="text-muted-foreground hover:text-primary">
            Repository: github.com/gastroconnect/core
         </Button>
      </div>
    </div>
  );
}