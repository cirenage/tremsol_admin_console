
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogOut, ChevronRight } from "lucide-react"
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

export function AdminSidebar() {
  const pathname = usePathname()
  const { profile, hasPermission } = useAuth()

  const handleLogout = async () => {
    await signOut(auth)
  }

  const filteredNav = adminNavigation.filter(item => hasPermission(item.permission))

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
            <span className="font-bold">A</span>
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-bold text-slate-900">Agape Admin</span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Console</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[11px] font-semibold uppercase text-slate-400">Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredNav.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.path}
                    tooltip={item.name}
                    className={cn(
                      "flex items-center gap-3 px-4 py-2.5 transition-all duration-200",
                      pathname === item.path 
                        ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-primary"
                    )}
                  >
                    <Link href={item.path}>
                      <item.icon className="h-4.5 w-4.5 shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 px-2 mb-4 group-data-[collapsible=icon]:hidden">
          <Avatar className="h-8 w-8 border border-white shadow-sm">
            <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
              {profile?.username?.[0]?.toUpperCase() || 'A'}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate text-slate-900">{profile?.username || 'Admin'}</span>
            <span className="text-[10px] text-muted-foreground truncate uppercase">{profile?.role}</span>
          </div>
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-slate-500 hover:text-destructive hover:bg-destructive/5 px-2"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          <span className="ml-3 group-data-[collapsible=icon]:hidden">Logout</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
