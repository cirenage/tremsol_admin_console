
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  FileText,
  Settings,
  Shirt,
  Film,
  Gamepad2,
  Briefcase,
  Ticket,
  Layers,
  Home,
  PlusCircle
} from 'lucide-react';

export interface NavItem {
  name: string;
  path: string;
  icon: any;
  permission: string;
}

export const adminNavigation: NavItem[] = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, permission: 'dashboard' },
  { name: 'Products', path: '/products', icon: Package, permission: 'products' },
  { name: 'Add Product', path: '/products/new', icon: PlusCircle, permission: 'products' },
  { name: 'Categories', path: '/categories', icon: Layers, permission: 'categories' },
  { name: 'Orders', path: '/orders', icon: ShoppingCart, permission: 'orders' },
  { name: 'Users', path: '/users', icon: Users, permission: 'users' },
  { name: 'Fashion', path: '/fashion', icon: Shirt, permission: 'fashion' },
  { name: 'Movies', path: '/movies', icon: Film, permission: 'movies' },
  { name: 'Games', path: '/games', icon: Gamepad2, permission: 'games' },
  { name: 'Jobs', path: '/jobs', icon: Briefcase, permission: 'jobs' },
  { name: 'Promo Codes', path: '/promo-codes', icon: Ticket, permission: 'promo_codes' },
  { name: 'Homepage Content', path: '/homepage', icon: Home, permission: 'homepage' },
  { name: 'Reports', path: '/reports', icon: FileText, permission: 'reports' },
  { name: 'Settings', path: '/settings', icon: Settings, permission: 'settings' },
];
