
"use client"
import React from 'react';
import { Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Categories</h1>
        <p className="text-muted-foreground">Organize your products into logical groups.</p>
      </div>
      <Card className="border-none shadow-sm ring-1 ring-slate-200 bg-white">
        <CardContent className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-4">
          <div className="p-4 bg-slate-100 rounded-full">
            <Layers className="h-10 w-10 text-slate-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Category Management Coming Soon</h2>
          <p className="text-slate-500 max-w-md">We are currently building the category management interface. Check back soon for updates.</p>
        </CardContent>
      </Card>
    </div>
  );
}
