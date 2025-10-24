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
    created_at: string;
}
