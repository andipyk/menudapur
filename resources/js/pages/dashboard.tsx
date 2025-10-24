import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard, menu } from '@/routes';
import { type BreadcrumbItem, type MenuStock } from '@/types';
import { Head } from '@inertiajs/react';
import { StockOverviewCard } from '@/components/menu/stock-overview-card';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

// Mock stock data for dashboard
const mockDashboardStocks: MenuStock[] = [
    {
        menu_id: 1,
        date: '2025-01-24',
        daily_quota: 25,
        sold_count: 10,
        remaining_count: 15,
        is_sold_out: false,
        auto_close_enabled: true
    },
    {
        menu_id: 2,
        date: '2025-01-24',
        daily_quota: 30,
        sold_count: 30,
        remaining_count: 0,
        is_sold_out: true,
        auto_close_enabled: true
    },
    {
        menu_id: 4,
        date: '2025-01-24',
        daily_quota: 20,
        sold_count: 3,
        remaining_count: 17,
        is_sold_out: false,
        auto_close_enabled: true
    },
    {
        menu_id: 5,
        date: '2025-01-24',
        daily_quota: 50,
        sold_count: 45,
        remaining_count: 5,
        is_sold_out: false,
        auto_close_enabled: true
    },
    {
        menu_id: 6,
        date: '2025-01-24',
        daily_quota: 15,
        sold_count: 2,
        remaining_count: 13,
        is_sold_out: false,
        auto_close_enabled: true
    }
];

export default function Dashboard() {
    const [stocks] = useState<MenuStock[]>(mockDashboardStocks);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    {/* Stock Overview Card */}
                    <StockOverviewCard
                        stocks={stocks}
                        onViewDetails={() => window.location.href = menu().url + '?tab=stock'}
                        onSetQuotas={() => window.location.href = menu().url + '?tab=stock'}
                        className="md:col-span-1"
                    />
                    
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>
        </AppLayout>
    );
}
