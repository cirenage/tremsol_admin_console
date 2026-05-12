"use client"

import React, { useEffect, useState } from 'react';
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
import { Product, Order, UserProfile } from '@/types';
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

        const published = (products as Product[]).filter(p => p.isPublish).length;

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
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-32 w-full" />)}
        </div>
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome to your Agape Admin Console overview.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow ring-1 ring-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.title}</p>
                <h3 className="text-2xl font-bold mt-1 text-slate-900">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm ring-1 ring-slate-200">
          <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50 pb-4">
            <CardTitle className="text-lg font-bold">Recent Orders</CardTitle>
            <Badge variant="outline" className="bg-white">Last 5 Orders</Badge>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="font-semibold">Order ID</TableHead>
                  <TableHead className="font-semibold">Customer</TableHead>
                  <TableHead className="font-semibold text-right">Amount</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Date</TableHead>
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
                    <TableRow key={order.id} className="hover:bg-slate-50/80 transition-colors">
                      <TableCell className="font-mono text-xs text-primary font-semibold">#{order.id.slice(0, 8)}</TableCell>
                      <TableCell className="font-medium">{order.customerName}</TableCell>
                      <TableCell className="text-right font-semibold">${order.totalAmount?.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={order.status === 'delivered' ? 'default' : order.status === 'pending' ? 'destructive' : 'secondary'}
                          className="capitalize"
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

        <div className="space-y-8">
          <Card className="border-none shadow-sm ring-1 ring-slate-200">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-lg font-bold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2">
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors text-left group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-md group-hover:bg-blue-100 transition-colors">
                    <Package className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium">Add New Product</span>
                </div>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors text-left group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-50 rounded-md group-hover:bg-orange-100 transition-colors">
                    <AlertCircle className="h-4 w-4 text-orange-600" />
                  </div>
                  <span className="text-sm font-medium">Pending Approvals</span>
                </div>
                <Badge variant="destructive" className="h-5 px-1.5">{stats.pendingOrders}</Badge>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors text-left group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 rounded-md group-hover:bg-purple-100 transition-colors">
                    <Users className="h-4 w-4 text-purple-600" />
                  </div>
                  <span className="text-sm font-medium">View User Reports</span>
                </div>
              </button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm ring-1 ring-slate-200 bg-primary text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <TrendingUp size={120} />
            </div>
            <CardHeader>
              <CardTitle className="text-lg font-bold text-white/90">Agape Growth</CardTitle>
            </CardHeader>
            <CardContent className="pb-8">
              <p className="text-white/70 text-sm">Your store's reach has increased by 12% this week compared to last month.</p>
              <button className="mt-6 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-semibold transition-colors">
                View Detailed Analytics
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}