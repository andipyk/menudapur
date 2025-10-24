import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
    TrendingUp, 
    DollarSign, 
    ShoppingCart, 
    FileDown,
    Download,
    Calendar,
    ChefHat,
    Apple,
    Pizza,
    IceCream,
    Coffee,
    Star
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Sales Report',
        href: '/sales-report',
    },
];

// Mock data for sales transactions
const mockSalesTransactions = [
    {
        id: 1,
        menu_item_id: 1,
        menu_item_name: 'Grilled Salmon',
        category: 'Main Course',
        quantity: 15,
        price: 24.99,
        total: 374.85,
        date: '2024-01-15',
    },
    {
        id: 2,
        menu_item_id: 2,
        menu_item_name: 'Caesar Salad',
        category: 'Salads',
        quantity: 8,
        price: 12.99,
        total: 103.92,
        date: '2024-01-15',
    },
    {
        id: 3,
        menu_item_id: 3,
        menu_item_name: 'Margherita Pizza',
        category: 'Pizza',
        quantity: 12,
        price: 18.99,
        total: 227.88,
        date: '2024-01-15',
    },
    {
        id: 4,
        menu_item_id: 4,
        menu_item_name: 'Chocolate Cake',
        category: 'Desserts',
        quantity: 6,
        price: 8.99,
        total: 53.94,
        date: '2024-01-15',
    },
    {
        id: 5,
        menu_item_id: 5,
        menu_item_name: 'Cappuccino',
        category: 'Beverages',
        quantity: 20,
        price: 4.99,
        total: 99.80,
        date: '2024-01-15',
    },
    {
        id: 6,
        menu_item_id: 1,
        menu_item_name: 'Grilled Salmon',
        category: 'Main Course',
        quantity: 8,
        price: 24.99,
        total: 199.92,
        date: '2024-01-14',
    },
    {
        id: 7,
        menu_item_id: 3,
        menu_item_name: 'Margherita Pizza',
        category: 'Pizza',
        quantity: 10,
        price: 18.99,
        total: 189.90,
        date: '2024-01-14',
    },
    {
        id: 8,
        menu_item_id: 5,
        menu_item_name: 'Cappuccino',
        category: 'Beverages',
        quantity: 15,
        price: 4.99,
        total: 74.85,
        date: '2024-01-14',
    },
    {
        id: 9,
        menu_item_id: 2,
        menu_item_name: 'Caesar Salad',
        category: 'Salads',
        quantity: 5,
        price: 12.99,
        total: 64.95,
        date: '2024-01-13',
    },
    {
        id: 10,
        menu_item_id: 4,
        menu_item_name: 'Chocolate Cake',
        category: 'Desserts',
        quantity: 4,
        price: 8.99,
        total: 35.96,
        date: '2024-01-13',
    },
];

const categoryIcons = {
    'Main Course': ChefHat,
    'Salads': Apple,
    'Pizza': Pizza,
    'Desserts': IceCream,
    'Beverages': Coffee,
};

const categoryColors = {
    'Main Course': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    'Salads': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    'Pizza': 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
    'Desserts': 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
    'Beverages': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
};

export default function SalesReport() {
    const [selectedPeriod, setSelectedPeriod] = useState('today');
    const [isGenerateReportDialogOpen, setIsGenerateReportDialogOpen] = useState(false);

    // Filter transactions based on selected period
    const getFilteredTransactions = () => {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        switch (selectedPeriod) {
            case 'today':
                return mockSalesTransactions.filter(t => t.date === todayStr);
            case 'week':
                const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
                return mockSalesTransactions.filter(t => new Date(t.date) >= weekAgo);
            case 'month':
                const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
                return mockSalesTransactions.filter(t => new Date(t.date) >= monthAgo);
            default:
                return mockSalesTransactions;
        }
    };

    const filteredTransactions = getFilteredTransactions();

    // Calculate metrics
    const totalSales = filteredTransactions.reduce((sum, t) => sum + t.total, 0);
    const totalOrders = filteredTransactions.length;
    const averageOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

    // Calculate best-selling items
    const bestSellingItems = filteredTransactions.reduce((acc, transaction) => {
        const existing = acc.find(item => item.menu_item_id === transaction.menu_item_id);
        if (existing) {
            existing.quantity += transaction.quantity;
            existing.total += transaction.total;
        } else {
            acc.push({
                menu_item_id: transaction.menu_item_id,
                menu_item_name: transaction.menu_item_name,
                category: transaction.category,
                quantity: transaction.quantity,
                total: transaction.total,
            });
        }
        return acc;
    }, [] as any[]).sort((a, b) => b.quantity - a.quantity);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
    };

    const getIconComponent = (category: string) => {
        const IconComponent = categoryIcons[category as keyof typeof categoryIcons];
        return IconComponent || ChefHat;
    };

    const handleGenerateReport = () => {
        // Mock report generation - in real implementation, this would call backend API
        console.log('Generating report for period:', selectedPeriod);
        console.log('Report data:', {
            period: selectedPeriod,
            totalSales,
            totalOrders,
            averageOrderValue,
            bestSellingItems,
        });
        
        // For now, just show a success message
        setIsGenerateReportDialogOpen(false);
        alert('Report generated successfully! (Mock implementation)');
    };

    const EmptyState = () => (
        <div className="flex flex-col items-center justify-center py-12">
            <TrendingUp className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No sales data available</h3>
            <p className="text-muted-foreground text-center">
                No sales transactions found for the selected period.
            </p>
        </div>
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Sales Report" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center justify-between pb-2">
                    <div>
                        <h1 className="text-2xl font-bold">Sales Report</h1>
                        <p className="text-muted-foreground">
                            Track your restaurant sales performance
                        </p>
                    </div>
                    <Button onClick={() => setIsGenerateReportDialogOpen(true)}>
                        <FileDown className="h-4 w-4 mr-2" />
                        Create Report
                    </Button>
                </div>

                {/* Period Filter */}
                <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="today">Today</TabsTrigger>
                        <TabsTrigger value="week">This Week</TabsTrigger>
                        <TabsTrigger value="month">This Month</TabsTrigger>
                    </TabsList>

                    <TabsContent value={selectedPeriod} className="space-y-6">
                        {/* Summary Cards */}
                        <div className="grid gap-4 md:grid-cols-3">
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{formatPrice(totalSales)}</div>
                                    <p className="text-xs text-muted-foreground">
                                        Revenue for selected period
                                    </p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                                    <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{totalOrders}</div>
                                    <p className="text-xs text-muted-foreground">
                                        Number of transactions
                                    </p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Average Order Value</CardTitle>
                                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{formatPrice(averageOrderValue)}</div>
                                    <p className="text-xs text-muted-foreground">
                                        Per transaction average
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Best Selling Items */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Best Selling Items</CardTitle>
                                <p className="text-sm text-muted-foreground">
                                    Top performing menu items for the selected period
                                </p>
                            </CardHeader>
                            <CardContent>
                                {bestSellingItems.length > 0 ? (
                                    <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Menu Item</TableHead>
                                                    <TableHead>Category</TableHead>
                                                    <TableHead>Quantity Sold</TableHead>
                                                    <TableHead>Revenue</TableHead>
                                                    <TableHead>Performance</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {bestSellingItems.map((item, index) => {
                                                    const IconComponent = getIconComponent(item.category);
                                                    const isTopSeller = index < 3;
                                                    return (
                                                        <TableRow key={item.menu_item_id}>
                                                            <TableCell>
                                                                <div className="font-medium">{item.menu_item_name}</div>
                                                            </TableCell>
                                                            <TableCell>
                                                                <Badge className={categoryColors[item.category as keyof typeof categoryColors]}>
                                                                    <IconComponent className="h-3 w-3 mr-1" />
                                                                    {item.category}
                                                                </Badge>
                                                            </TableCell>
                                                            <TableCell>
                                                                <div className="font-medium">{item.quantity}</div>
                                                            </TableCell>
                                                            <TableCell>
                                                                <div className="font-medium">{formatPrice(item.total)}</div>
                                                            </TableCell>
                                                            <TableCell>
                                                                {isTopSeller && (
                                                                    <Badge variant="secondary">
                                                                        <Star className="h-3 w-3 mr-1" />
                                                                        Top {index + 1}
                                                                    </Badge>
                                                                )}
                                                            </TableCell>
                                                        </TableRow>
                                                    );
                                                })}
                                            </TableBody>
                                        </Table>
                                    </div>
                                ) : (
                                    <EmptyState />
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                {/* Generate Report Dialog */}
                <Dialog open={isGenerateReportDialogOpen} onOpenChange={setIsGenerateReportDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Generate Sales Report</DialogTitle>
                            <DialogDescription>
                                Create a downloadable report for the selected period: <strong>{selectedPeriod}</strong>
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="rounded-lg border p-4">
                                <h4 className="font-medium mb-2">Report Summary</h4>
                                <div className="space-y-1 text-sm text-muted-foreground">
                                    <div>Total Sales: {formatPrice(totalSales)}</div>
                                    <div>Total Orders: {totalOrders}</div>
                                    <div>Average Order Value: {formatPrice(averageOrderValue)}</div>
                                    <div>Top Items: {bestSellingItems.length}</div>
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsGenerateReportDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleGenerateReport}>
                                <Download className="h-4 w-4 mr-2" />
                                Generate Report
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}
