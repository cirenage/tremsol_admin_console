"use client"

import React, { useState } from 'react';
import { 
  FileText, 
  Users, 
  ShoppingCart, 
  Package, 
  TrendingUp, 
  Download, 
  Calendar as CalendarIcon,
  ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const reportTypes = [
  { 
    id: 'users', 
    title: 'Users Report', 
    description: 'Detailed analysis of user demographics and growth.', 
    icon: Users,
    color: 'bg-blue-50 text-blue-600'
  },
  { 
    id: 'orders', 
    title: 'Orders Report', 
    description: 'Sales performance, order frequency, and revenue.', 
    icon: ShoppingCart,
    color: 'bg-orange-50 text-orange-600'
  },
  { 
    id: 'inventory', 
    title: 'Inventory Report', 
    description: 'Stock levels, low-stock alerts, and movement.', 
    icon: Package,
    color: 'bg-purple-50 text-purple-600'
  },
  { 
    id: 'social', 
    title: 'Social Dashboard', 
    description: 'Engagement, likes, and product ratings.', 
    icon: TrendingUp,
    color: 'bg-green-50 text-green-600'
  },
];

export default function ReportsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">Export data and gain insights into the Tremsol ecosystem.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("justify-start text-left font-normal w-[240px]", !date && "text-muted-foreground")}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date range</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <Button className="gap-2">
            <Download className="h-4 w-4" /> Export All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportTypes.map((report) => (
          <Card key={report.id} className="group border-none shadow-sm ring-1 ring-slate-200 hover:ring-primary/50 transition-all cursor-pointer">
            <CardHeader className="pb-3">
              <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", report.color)}>
                <report.icon className="h-6 w-6" />
              </div>
              <CardTitle className="text-lg font-bold">{report.title}</CardTitle>
              <CardDescription className="text-sm leading-relaxed">{report.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full justify-between p-0 group-hover:text-primary">
                View Details <ChevronRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-none shadow-sm ring-1 ring-slate-200">
        <CardHeader className="border-b bg-slate-50/50">
          <CardTitle className="text-lg font-bold">Recent Audit Logs</CardTitle>
          <CardDescription>System-wide actions and security events.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="p-4 flex items-center justify-between text-sm hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center">
                    <FileText className="h-4 w-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Product Update: "Nike Air Max"</p>
                    <p className="text-xs text-muted-foreground">Modified by admin@tremsol.com</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">{format(new Date(), 'MMM d, h:mm a')}</p>
                  <p className="text-[10px] text-primary uppercase font-bold mt-1 tracking-tighter">SUCCESS</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 text-center border-t bg-slate-50/30">
            <Button variant="link" className="text-xs">View all system logs</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
