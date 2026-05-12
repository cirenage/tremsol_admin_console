"use client"

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  Users, 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  AlertCircle, 
  PackageCheck, 
  PackageX,
  ArrowUpRight,
  Plus,
  ArrowRight,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getDocuments } from '@/firebase/services';
import { limit, orderBy, where } from 'firebase/firestore';
import { Product, Order } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    publishedProducts: 0,
    unpublishedProducts: 0,
  });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [users, products, orders, pending] = await Promise.all([
          getDocuments('users'),
          getDocuments('products'),
          getDocuments('ordersitems'),
          getDocuments('ordersitems', [where('status', '==', 'pending')]),
        ]);

        const productsTyped = products as Product[];
        const published = productsTyped.filter(p => p.isPublish).length;

        setStats({
          totalUsers: users.length,
          totalProducts: products.length,
          totalOrders: orders.length,
          pendingOrders: pending.length,
          publishedProducts: published,
          unpublishedProducts: products.length - published,
        });

        const recent = await getDocuments('ordersitems', [
          orderBy('createdAt', 'desc'),
          limit(5)
        ]);
        setRecentOrders(recent as any as Order[]);

      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statCards = [
    { title: 'Customer Base', value: stats.totalUsers, icon: Users, trend: '+12%', color: 'text-primary', bg: 'bg-primary/5', border: 'border-primary/20' },
    { title: 'Product Catalog', value: stats.totalProducts, icon: Package, trend: '+5%', color: 'text-accent', bg: 'bg-accent/5', border: 'border-accent/20' },
    { title: 'Gross Orders', value: stats.totalOrders, icon: ShoppingCart, trend: '+8%', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
    { title: 'Pending Tasks', value: stats.pendingOrders, icon: AlertCircle, trend: 'Action Required', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
    { title: 'Active Items', value: stats.publishedProducts, icon: PackageCheck, trend: '85% active', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
    { title: 'Draft Items', value: stats.unpublishedProducts, icon: PackageX, trend: 'Inventory', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
  ];

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse p-4 md:p-0">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)}
        </div>
        <Skeleton className="h-[500px] w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-accent font-black tracking-widest text-[10px] uppercase">
            <Activity className="h-3 w-3" />
            Real-time Performance
          </div>
          <h1 className="text-4xl font-black tracking-tight text-primary">Commerce Hub</h1>
          <p className="text-slate-500 font-medium">TREMSOL ecosystem metrics and administration portal.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button asChild variant="outline" className="rounded-xl h-11 border-primary/20 font-bold hover:bg-slate-50">
            <Link href="/reports">View Analytics</Link>
          </Button>
          <Button asChild className="rounded-xl h-11 bg-accent hover:bg-accent/90 shadow-lg shadow-accent/20 font-bold">
            <Link href="/products/new" className="gap-2">
              <Plus className="h-4 w-4" />
              New Product
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((stat, i) => (
          <Card key={i} className={cn("border-none shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 ring-1 bg-white rounded-2xl overflow-hidden", stat.border)}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className={cn("p-2.5 rounded-xl shadow-sm", stat.bg)}>
                  <stat.icon className={cn("h-5 w-5", stat.color)} />
                </div>
                <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                  {stat.trend} <ArrowUpRight className="h-3 w-3 ml-0.5" />
                </div>
              </div>
              <div className="mt-5">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">{stat.title}</p>
                <h3 className="text-3xl font-black mt-1 text-primary">{stat.value.toLocaleString()}</h3>
              </div>
            </CardContent>
            <div className={cn("h-1 w-full", stat.bg.replace('/5', ''))}></div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Card className="lg:col-span-8 border-none shadow-xl ring-1 ring-slate-200 bg-white rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/40 p-6">
            <div className="space-y-1">
              <CardTitle className="text-xl font-black text-primary">Live Transactions</CardTitle>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Latest system activity</p>
            </div>
            <Button variant="ghost" size="sm" asChild className="rounded-xl hover:bg-primary/5 hover:text-primary font-bold">
              <Link href="/orders" className="gap-2">
                Full Log <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/20">
                <TableRow className="hover:bg-transparent border-slate-100">
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pl-6">Identifier</TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">Account</TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest text-right">Value</TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest text-center">Lifecycle</TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pr-6">Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-48 text-center">
                      <div className="flex flex-col items-center gap-2 opacity-30">
                        <ShoppingCart className="h-12 w-12" />
                        <p className="text-sm font-bold uppercase tracking-widest">Awaiting transaction data...</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  recentOrders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-slate-50/30 transition-colors border-slate-50">
                      <TableCell className="pl-6 py-4">
                        <span className="font-mono text-xs text-accent font-black bg-accent/5 px-2 py-1 rounded-md">
                          #{order.id.slice(0, 8).toUpperCase()}
                        </span>
                      </TableCell>
                      <TableCell className="font-bold text-slate-700">{order.customerName}</TableCell>
                      <TableCell className="text-right font-black text-primary">
                        ${order.totalAmount?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge 
                          className={cn(
                            "capitalize px-3 py-1 font-black text-[10px] tracking-widest border-none shadow-sm",
                            order.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                            order.status === 'pending' ? 'bg-red-100 text-red-700' : 
                            'bg-primary/10 text-primary'
                          )}
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-6 text-slate-400 font-bold text-[11px]">
                        {order.createdAt ? format(order.createdAt.toDate(), 'MMM d, yyyy') : 'N/A'}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-xl ring-1 ring-slate-200 bg-white rounded-2xl overflow-hidden">
            <CardHeader className="border-b bg-slate-50/40 p-6">
              <CardTitle className="text-xl font-black text-primary">Expedited Tools</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2">
              <Link href="/products/new" className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-all group border border-transparent hover:border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/5 rounded-2xl group-hover:bg-primary transition-colors">
                    <Package className="h-5 w-5 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <span className="text-sm font-black text-slate-900 block">Catalog Entry</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Add new asset</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-accent transition-all group-hover:translate-x-1" />
              </Link>
              
              <Link href="/orders" className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-all group border border-transparent hover:border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-accent/5 rounded-2xl group-hover:bg-accent transition-colors">
                    <ShoppingCart className="h-5 w-5 text-accent group-hover:text-white" />
                  </div>
                  <div>
                    <span className="text-sm font-black text-slate-900 block">Order Queue</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Process sales</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-red-500 text-white font-black h-6 min-w-6 px-1.5 flex items-center justify-center rounded-lg">{stats.pendingOrders}</Badge>
                  <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-accent transition-all group-hover:translate-x-1" />
                </div>
              </Link>

              <Link href="/users" className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-all group border border-transparent hover:border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-2xl group-hover:bg-primary transition-colors">
                    <Users className="h-5 w-5 text-slate-600 group-hover:text-white" />
                  </div>
                  <div>
                    <span className="text-sm font-black text-slate-900 block">Identity Access</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Manage users</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-accent transition-all group-hover:translate-x-1" />
              </Link>
            </CardContent>
          </Card>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-primary to-[#10428e] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 scale-150 rotate-12 transition-transform group-hover:scale-125 duration-700">
              <TrendingUp size={160} />
            </div>
            <div className="relative z-10 space-y-6">
              <div className="space-y-2">
                <Badge className="bg-accent text-white font-black tracking-widest uppercase text-[9px] mb-2 border-none">Performance Insight</Badge>
                <h3 className="text-2xl font-black leading-tight">TREMSOL Ecosystem Growth</h3>
                <p className="text-white/70 text-sm font-medium leading-relaxed">System metrics are currently trending upwards with a 12% increase in user retention this month.</p>
              </div>
              <Button asChild className="w-full bg-white text-primary hover:bg-slate-100 rounded-xl font-black shadow-xl shadow-black/20">
                <Link href="/reports">Analyze Deep Data</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}