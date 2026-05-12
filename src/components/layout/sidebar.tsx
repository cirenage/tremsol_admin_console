"use client"

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  FileText, 
  Settings, 
  Image as ImageIcon, 
  Film, 
  Gamepad2, 
  Briefcase, 
  Ticket, 
  Palette,
  LogOut,
  Shirt
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, permission: 'dashboard' },
  { name: 'Products', path: '/products', icon: Package, permission: 'products' },
  { name: 'Orders', path: '/orders', icon: ShoppingCart, permission: 'orders' },
  { name: 'Users', path: '/users', icon: Users, permission: 'users' },
  { name: 'Fashion', path: '/fashion', icon: Shirt, permission: 'fashion' },
  { name: 'Movies', path: '/movies', icon: Film, permission: 'movies' },
  { name: 'Games', path: '/games', icon: Gamepad2, permission: 'games' },
  { name: 'Jobs', path: '/jobs', icon: Briefcase, permission: 'jobs' },
  { name: 'Promo Codes', path: '/promo-codes', icon: Ticket, permission: 'promo_codes' },
  { name: 'Settings', path: '/settings', icon: Settings, permission: 'settings' },
  { name: 'Reports', path: '/reports', icon: FileText, permission: 'reports' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { hasPermission, profile } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="flex h-screen w-64 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border sticky top-0">
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tight text-white">Agape Admin</h1>
        <p className="text-xs text-sidebar-foreground/60 mt-1 uppercase tracking-wider font-semibold">Console</p>
      </div>

      <ScrollArea className="flex-1 px-3">
        <nav className="space-y-1">
          {menuItems.map((item) => {
            if (!hasPermission(item.permission)) return null;
            const isActive = pathname.startsWith(item.path);
            
            return (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors group",
                  isActive 
                    ? "bg-primary text-primary-foreground font-medium" 
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                )}
              >
                <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-sidebar-foreground/40 group-hover:text-sidebar-foreground")} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="p-4 mt-auto border-t border-sidebar-border bg-sidebar-accent/30">
        <div className="flex items-center gap-3 px-3 py-2 mb-4">
          <div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center text-primary-foreground font-bold border border-primary/40">
            {profile?.username?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">{profile?.username || 'Admin'}</p>
            <p className="text-xs text-sidebar-foreground/50 truncate capitalize">{profile?.role}</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="mr-3 h-5 w-5" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}