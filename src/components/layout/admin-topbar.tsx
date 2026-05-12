
"use client"

import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAuth } from '@/hooks/use-auth';

export function AdminTopbar() {
  const { profile } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-white/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="-ml-2 h-9 w-9 text-slate-500" />
        <div className="h-6 w-px bg-slate-200 hidden md:block"></div>
        <div className="relative w-72 hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search records..."
            className="w-full h-9 bg-slate-50 pl-10 border-slate-200 focus-visible:ring-primary/20"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative h-9 w-9 text-slate-500 hover:bg-slate-50">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 flex h-2 w-2 rounded-full bg-destructive border-2 border-white"></span>
        </Button>
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-900 leading-none">{profile?.username}</p>
            <p className="text-[10px] text-muted-foreground mt-1 uppercase font-medium tracking-tight">Verified {profile?.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
