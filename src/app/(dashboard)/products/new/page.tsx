"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Save, 
  Sparkles, 
  Upload, 
  X, 
  Loader2,
  Image as ImageIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { createDocument, uploadFile } from '@/firebase/services';
import { toast } from '@/hooks/use-toast';
import { aiGenerateProductDescription } from '@/ai/flows/ai-generate-product-description-flow';
import Image from 'next/image';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    productname: '',
    productcategory: '',
    productsubcat: '',
    productprice: '',
    productsellingprice: '',
    productdescription: '',
    isPublish: true,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles([...files, ...newFiles]);
      
      const newPreviews = newFiles.map(file => URL.createObjectURL(file));
      setPreviews([...previews, ...newPreviews]);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);

    const newPreviews = [...previews];
    newPreviews.splice(index, 1);
    setPreviews(newPreviews);
  };

  const handleGenerateAI = async () => {
    if (!formData.productname || !formData.productcategory) {
      toast({ variant: 'destructive', description: "Please enter a product name and category first." });
      return;
    }
    
    setAiLoading(true);
    try {
      const result = await aiGenerateProductDescription({
        productName: formData.productname,
        productCategory: formData.productcategory,
      });
      setFormData(prev => ({ ...prev, productdescription: result.description }));
      toast({ title: 'AI Generated', description: 'Product description has been created.' });
    } catch (error) {
      toast({ variant: 'destructive', description: 'Failed to generate AI description.' });
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let mainImageUrl = '';
      const allImageUrls: string[] = [];

      for (let i = 0; i < files.length; i++) {
        const url = await uploadFile(`PRODUCTS/${Date.now()}_${files[i].name}`, files[i]);
        if (i === 0) mainImageUrl = url;
        allImageUrls.push(url);
      }

      await createDocument('products', {
        ...formData,
        productprice: parseFloat(formData.productprice || '0'),
        productsellingprice: parseFloat(formData.productsellingprice || '0'),
        image: mainImageUrl,
        images: allImageUrls,
      });

      toast({ title: 'Success', description: 'Product created successfully.' });
      router.push('/products');
    } catch (error) {
      toast({ variant: 'destructive', description: 'Failed to save product.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Create Product</h1>
            <p className="text-muted-foreground">Add a new item to your store catalog.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={loading} className="gap-2">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Product
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-sm ring-1 ring-slate-200">
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="productname">Product Name</Label>
                <Input 
                  id="productname" 
                  placeholder="e.g. Premium Wireless Headphones" 
                  value={formData.productname}
                  onChange={e => setFormData(prev => ({ ...prev, productname: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select onValueChange={v => setFormData(prev => ({ ...prev, productcategory: v }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Electronics">Electronics</SelectItem>
                      <SelectItem value="Fashion">Fashion</SelectItem>
                      <SelectItem value="Food">Food</SelectItem>
                      <SelectItem value="Home">Home</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subcat">Subcategory</Label>
                  <Input 
                    id="subcat" 
                    placeholder="e.g. Audio" 
                    value={formData.productsubcat}
                    onChange={e => setFormData(prev => ({ ...prev, productsubcat: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="description">Description</Label>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    type="button"
                    className="h-8 text-primary gap-1"
                    onClick={handleGenerateAI}
                    disabled={aiLoading}
                  >
                    {aiLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                    AI Generate
                  </Button>
                </div>
                <Textarea 
                  id="description" 
                  placeholder="Tell customers about your product..." 
                  className="min-h-[150px]"
                  value={formData.productdescription}
                  onChange={e => setFormData(prev => ({ ...prev, productdescription: e.target.value }))}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm ring-1 ring-slate-200">
            <CardHeader>
              <CardTitle>Media Gallery</CardTitle>
              <CardDescription>Upload high quality images of your product.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                {previews.map((preview, idx) => (
                  <div key={idx} className="relative aspect-square rounded-lg border overflow-hidden group">
                    <Image src={preview} alt="preview" fill className="object-cover" />
                    <button 
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="absolute top-1 right-1 h-6 w-6 rounded-full bg-destructive text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                    {idx === 0 && (
                      <div className="absolute bottom-0 left-0 right-0 bg-primary text-[10px] text-white text-center py-0.5 font-bold">MAIN</div>
                    )}
                  </div>
                ))}
                <label className="aspect-square rounded-lg border border-dashed flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors gap-2">
                  <Upload className="h-6 w-6 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground font-medium">Upload</span>
                  <input type="file" multiple className="hidden" onChange={handleFileChange} accept="image/*" />
                </label>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="border-none shadow-sm ring-1 ring-slate-200">
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="price">Original Price ($)</Label>
                <Input 
                  id="price" 
                  type="number" 
                  placeholder="0.00" 
                  value={formData.productprice}
                  onChange={e => setFormData(prev => ({ ...prev, productprice: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="selling">Selling Price ($)</Label>
                <Input 
                  id="selling" 
                  type="number" 
                  placeholder="0.00" 
                  value={formData.productsellingprice}
                  onChange={e => setFormData(prev => ({ ...prev, productsellingprice: e.target.value }))}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm ring-1 ring-slate-200">
            <CardHeader>
              <CardTitle>Status & Visibility</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Publish Immediately</Label>
                  <p className="text-xs text-muted-foreground">Visible to customers in the app.</p>
                </div>
                <Switch 
                  checked={formData.isPublish}
                  onCheckedChange={v => setFormData(prev => ({ ...prev, isPublish: v }))}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
