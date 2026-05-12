
"use client"
import React from 'react';
import { Briefcase } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function JobsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Job Board</h1>
      <Card className="border-none shadow-sm ring-1 ring-slate-200 bg-white min-h-[400px] flex items-center justify-center">
        <div className="text-center space-y-2">
          <Briefcase className="h-12 w-12 text-slate-300 mx-auto" />
          <h2 className="text-lg font-bold text-slate-700">Job Listings Placeholder</h2>
        </div>
      </Card>
    </div>
  );
}
