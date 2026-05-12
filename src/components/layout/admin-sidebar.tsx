"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { adminNavigation } from "@/lib/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { ScrollArea } from "@/components/ui/scroll-area"

export function AdminSidebar() {
  const pathname = usePathname()
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"

  return (
    <Sidebar collapsible="icon" className="border-r border-primary/10 shadow-xl z-40">
      <SidebarHeader className="p-4 bg-primary flex items-center justify-center h-16 transition-all duration-300">
        <Link href="/dashboard" className="flex items-center gap-3 w-full">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-lg shadow-accent/20 transition-transform hover:scale-110 active:scale-95">
            <span className="font-bold text-xl">T</span>
          </div>
          {!isCollapsed && (
            <div className="flex flex-col overflow-hidden animate-in fade-in slide-in-from-left-2 duration-300">
              <span className="text-sm font-black tracking-tight text-white leading-none">TREMSOL</span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent mt-0.5">Admin Console</span>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent className="bg-primary/95 backdrop-blur-sm px-2 py-4">
        <ScrollArea className="h-full">
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-4 h-auto">
              Management
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1.5">
                {adminNavigation.map((item) => {
                  const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
                  return (
                    <SidebarMenuItem key={item.path}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.name}
                        className={cn(
                          "flex items-center gap-3 px-3 py-6 rounded-xl transition-all duration-200",
                          isActive 
                            ? "bg-accent text-white shadow-lg shadow-accent/30 hover:bg-accent/90" 
                            : "text-white/70 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        <Link href={item.path}>
                          <item.icon className={cn("h-5 w-5 shrink-0", isActive ? "text-white" : "text-white/50 group-hover:text-white")} />
                          <span className="font-bold text-sm tracking-tight">{item.name}</span>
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
      <SidebarRail className="hover:after:bg-accent" />
    </Sidebar>
  )
}