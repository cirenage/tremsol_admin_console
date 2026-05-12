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
  PackageX 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getDocuments } from '@/firebase/services';
import { limit, orderBy, where } from 'firebase/firestore';
import { Product, Order } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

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
    { title: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Total Orders', value: stats.totalOrders, icon: ShoppingCart, color: 'text-orange-600', bg: 'bg-orange-100' },
    { title: 'Pending Orders', value: stats.pendingOrders, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100' },
    { title: 'Published', value: stats.publishedProducts, icon: PackageCheck, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Unpublished', value: stats.unpublishedProducts, icon: PackageX, color: 'text-slate-600', bg: 'bg-slate-100' },
  ];

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-xl" />)}
        </div>
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Overview</h1>
        <p className="text-muted-foreground">Monitor your commerce ecosystem at a glance.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm transition-all hover:shadow-md ring-1 ring-slate-200 bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`p-2.5 rounded-xl ${stat.bg} shadow-sm`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.title}</p>
                <h3 className="text-2xl font-bold mt-1 text-slate-900">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm ring-1 ring-slate-200 bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/30 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800">Recent Activity</CardTitle>
            <Badge variant="secondary" className="bg-white border text-xs">Latest 5 Orders</Badge>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="font-semibold text-slate-600">Order ID</TableHead>
                  <TableHead className="font-semibold text-slate-600">Customer</TableHead>
                  <TableHead className="font-semibold text-slate-600 text-right">Amount</TableHead>
                  <TableHead className="font-semibold text-slate-600">Status</TableHead>
                  <TableHead className="font-semibold text-slate-600">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                      No recent orders found.
                    </TableCell>
                  </TableRow>
                ) : (
                  recentOrders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-slate-50/30 transition-colors">
                      <TableCell className="font-mono text-xs text-primary font-bold">#{order.id.slice(0, 8)}</TableCell>
                      <TableCell className="font-medium text-slate-700">{order.customerName}</TableCell>
                      <TableCell className="text-right font-bold text-slate-900">${order.totalAmount?.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={order.status === 'delivered' ? 'default' : order.status === 'pending' ? 'destructive' : 'secondary'}
                          className="capitalize px-2.5 py-0.5"
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs">
                        {order.createdAt ? format(order.createdAt.toDate(), 'MMM d, yyyy') : 'N/A'}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-sm ring-1 ring-slate-200 bg-white">
            <CardHeader className="border-b bg-slate-50/30">
              <CardTitle className="text-lg font-bold text-slate-800">Quick Tools</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-1">
              <Link href="/products/new" className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all text-left group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                    <Package className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">Add New Product</span>
                </div>
              </Link>
              <Link href="/orders" className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all text-left group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-50 rounded-lg group-hover:bg-orange-100 transition-colors">
                    <ShoppingCart className="h-4 w-4 text-orange-600" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">Manage Orders</span>
                </div>
                <Badge variant="destructive" className="h-5 px-2">{stats.pendingOrders}</Badge>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm ring-1 ring-slate-200 bg-primary text-white overflow-hidden relative group cursor-pointer">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <TrendingUp size={140} />
            </div>
            <CardHeader>
              <CardTitle className="text-lg font-bold text-white/90">Market Trends</CardTitle>
            </CardHeader>
            <CardContent className="pb-8">
              <p className="text-white/70 text-sm leading-relaxed">Your business analytics are trending upwards. Check full reports for growth metrics.</p>
              <Link href="/reports" className="mt-6 inline-block px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-all border border-white/20">
                View Reports
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
