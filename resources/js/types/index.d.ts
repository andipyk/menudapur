import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface VisibilitySchedule {
    date: string; // YYYY-MM-DD format
    is_visible: boolean;
}

export type MenuAvailabilityType = 'always' | 'scheduled' | 'hidden';

export interface MenuStock {
    menu_id: number;
    date: string; // YYYY-MM-DD format
    daily_quota: number;
    sold_count: number;
    remaining_count: number;
    is_sold_out: boolean;
    auto_close_enabled: boolean;
}

export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    category_id: number;
    is_best_seller: boolean;
    is_visible: boolean; // New: default visibility
    availability_type: MenuAvailabilityType; // New
    visibility_schedule?: VisibilitySchedule[]; // New
    stock?: MenuStock; // New: optional stock data
    created_at: string;
}

export interface Business {
    id: number;
    slug: string;
    name: string;
    description: string;
    logo?: string;
    whatsapp: string;
    bank_accounts?: BankAccount[];
}

export interface Category {
    id: number;
    name: string;
    icon: LucideIcon;
    business_id: number;
}

export interface CartItem {
    menuId: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

export interface CheckoutFormData {
    customerName: string;
    customerPhone: string;
    notes?: string;
    selectedBankAccountId?: number;
}

export interface BankAccount {
    id: number;
    bank_name: string;
    account_holder: string;
    account_number: string;
}
