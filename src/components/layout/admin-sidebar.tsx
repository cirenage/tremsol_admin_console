"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/hooks/use-auth"
import { auth } from "@/firebase"
import { signOut } from "firebase/auth"
import { adminNavigation } from "@/lib/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"

export function AdminSidebar() {
  const pathname = usePathname()
  const { profile, hasPermission } = useAuth()

  const handleLogout = async () => {
    await signOut(auth)
  }

  // Ensure items are shown for admin/superadmin users
  // If no allowedMenus, show everything by default for admins
  const filteredNav = adminNavigation.filter(item => {
    if (profile?.role === 'admin' || profile?.role === 'superadmin') {
      if (!profile.allowedMenus || profile.allowedMenus.length === 0) {
        return true;
      }
      return profile.allowedMenus.includes(item.permission);
    }
    return hasPermission(item.permission);
  });

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200">
      <SidebarHeader className="p-4 bg-white">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-105">
            <span className="font-bold text-lg">A</span>
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-bold text-slate-900">Agape Admin</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Console</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-white">
        <ScrollArea className="h-full">
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Main Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredNav.map((item) => {
                  const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
                  return (
                    <SidebarMenuItem key={item.path}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.name}
                        className={cn(
                          "flex items-center gap-3 px-4 py-6 rounded-xl transition-all duration-200 mx-2",
                          isActive 
                            ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary/95" 
                            : "text-slate-600 hover:bg-slate-50 hover:text-primary"
                        )}
                      >
                        <Link href={item.path}>
                          <item.icon className={cn("h-5 w-5 shrink-0", isActive ? "text-white" : "text-slate-400 group-hover:text-primary")} />
                          <span className="font-semibold group-data-[collapsible=icon]:hidden">{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 px-2 mb-4 group-data-[collapsible=icon]:hidden">
          <Avatar className="h-10 w-10 border-2 border-white shadow-sm ring-1 ring-slate-200">
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-bold">
              {profile?.username?.[0]?.toUpperCase() || profile?.email?.[0]?.toUpperCase() || 'A'}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-bold truncate text-slate-900">{profile?.username || 'Administrator'}</span>
            <span className="text-[10px] text-slate-500 truncate font-medium">{profile?.email}</span>
          </div>
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-slate-600 hover:text-destructive hover:bg-destructive/5 px-3 py-6 rounded-xl group transition-all"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
          <span className="ml-3 font-bold group-data-[collapsible=icon]:hidden">Sign Out</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
