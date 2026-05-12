import { Timestamp } from 'firebase/firestore';

export type UserRole = 'admin' | 'staff' | 'user';

export interface UserProfile {
  id: string;
  uid: string;
  email: string;
  username: string;
  role: UserRole;
  country?: string;
  lastOnline?: Timestamp;
  allowedMenus?: string[];
  active?: boolean;
}

export interface Product {
  id: string;
  productname: string;
  productdescription: string;
  productcategory: string;
  productsubcat: string;
  productprice: number;
  productsellingprice: number;
  productdiscprice?: number;
  cost_per_item?: number;
  productcompany?: string;
  supplier_name?: string;
  productlocation?: string;
  productstate?: string;
  producttag?: string;
  product_colors?: string[];
  product_sizes?: string[];
  image?: string;
  images?: string[];
  video_url?: string;
  tax?: number;
  rating?: number;
  likes?: number;
  productcustomers?: number;
  productminquantity?: number;
  delivery_days?: number;
  isPublish: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: OrderStatus;
  paymentConfirmed: boolean;
  totalAmount: number;
  shippingFee: number;
  paymentMethod: string;
  items: any[];
  shippingAddress: any;
  createdAt: Timestamp;
}