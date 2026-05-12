"use client"

import React from 'react';
import { Bell, Search, User, LogOut, Settings, HelpCircle, ShieldCheck } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/firebase';
import { signOut } from 'firebase/auth';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from 'next/link';

export function AdminTopbar() {
  const { profile } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-white/80 px-6 backdrop-blur-xl transition-all duration-300">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="-ml-2 h-9 w-9 text-slate-500 hover:text-accent hover:bg-accent/5" />
        <div className="h-6 w-px bg-slate-200 hidden md:block"></div>
        <div className="relative w-72 hidden md:block group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-accent transition-colors" />
          <Input
            type="search"
            placeholder="Search everything..."
            className="w-full h-10 bg-slate-50 pl-10 border-transparent focus-visible:bg-white focus-visible:ring-accent/20 focus-visible:border-accent/30 transition-all rounded-xl"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-2">
          <Button variant="ghost" size="icon" className="relative h-10 w-10 text-slate-500 hover:text-accent hover:bg-accent/5 transition-all">
            <Bell className="h-5 w-5" />
            <span className="absolute right-3 top-3 flex h-2 w-2 rounded-full bg-accent border-2 border-white animate-pulse"></span>
          </Button>
        </div>

        <div className="h-8 w-px bg-slate-100 mx-1"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 px-2 py-1 h-auto hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-slate-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-slate-900 leading-tight">{profile?.username}</p>
                <div className="flex items-center justify-end gap-1 mt-0.5">
                  <ShieldCheck className="h-3 w-3 text-accent" />
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{profile?.role}</p>
                </div>
              </div>
              <Avatar className="h-9 w-9 border-2 border-white shadow-md ring-1 ring-slate-100">
                <AvatarFallback className="bg-accent text-white text-xs font-black">
                  {profile?.username?.[0]?.toUpperCase() || 'A'}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 p-2 rounded-2xl shadow-2xl border-slate-100 mt-2">
            <DropdownMenuLabel className="px-3 py-3">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-black text-slate-900">{profile?.username}</span>
                <span className="text-xs font-medium text-slate-500 truncate">{profile?.email}</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="mx-2 bg-slate-100" />
            <div className="p-1">
              <DropdownMenuItem asChild className="rounded-xl py-2.5 px-3 cursor-pointer">
                <Link href="/settings" className="flex items-center gap-3">
                  <User className="h-4 w-4 text-slate-500" />
                  <span className="font-bold text-sm text-slate-700">Account Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl py-2.5 px-3 cursor-pointer">
                <Link href="/settings" className="flex items-center gap-3">
                  <Settings className="h-4 w-4 text-slate-500" />
                  <span className="font-bold text-sm text-slate-700">System Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-xl py-2.5 px-3 cursor-pointer">
                <HelpCircle className="h-4 w-4 text-slate-500" />
                <span className="font-bold text-sm text-slate-700">Support Center</span>
              </DropdownMenuItem>
            </div>
            <DropdownMenuSeparator className="mx-2 bg-slate-100" />
            <div className="p-1">
              <DropdownMenuItem 
                onClick={handleLogout}
                className="rounded-xl py-2.5 px-3 cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/5"
              >
                <LogOut className="h-4 w-4" />
                <span className="font-black text-sm">Sign Out Console</span>
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}