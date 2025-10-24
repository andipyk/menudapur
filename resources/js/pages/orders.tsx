import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { orders } from '@/routes';
import { type BreadcrumbItem, type MenuStock } from '@/types';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
    Search, 
    Eye, 
    ShoppingCart,
    Clock,
    CheckCircle,
    XCircle,
    Calendar,
    Phone,
    User,
    DollarSign,
    ChefHat,
    Filter,
    TrendingUp,
    Package,
    AlertTriangle
} from 'lucide-react';
import { 
    deductStock, 
    getStockForMenuItem as getStockForMenuItemUtil, 
    isMenuItemOrderable,
    getStockStatusText 
} from '@/lib/stock-utils';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Orders',
        href: orders().url,
    },
];

// Mock data untuk pesanan
const mockOrders = [
    {
        id: 'ORD-001',
        customer_name: 'Budi Santoso',
        customer_phone: '081234567890',
        order_time: '2024-01-15 10:30:00',
        status: 'pending',
        total_amount: 125000,
        items: [
            { menu_id: 1, menu_name: 'Grilled Salmon', quantity: 2, price: 24.99 },
            { menu_id: 2, menu_name: 'Caesar Salad', quantity: 1, price: 12.99 },
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 2, price: 4.99 }
        ],
        notes: 'Tidak pakai saus untuk salmon'
    },
    {
        id: 'ORD-002',
        customer_name: 'Siti Rahayu',
        customer_phone: '081234567891',
        order_time: '2024-01-15 11:15:00',
        status: 'confirmed',
        total_amount: 85000,
        items: [
            { menu_id: 3, menu_name: 'Margherita Pizza', quantity: 1, price: 18.99 },
            { menu_id: 4, menu_name: 'Chocolate Cake', quantity: 2, price: 8.99 }
        ],
        notes: 'Pizza extra cheese'
    },
    {
        id: 'ORD-003',
        customer_name: 'Ahmad Wijaya',
        customer_phone: '081234567892',
        order_time: '2024-01-15 12:00:00',
        status: 'completed',
        total_amount: 45000,
        items: [
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 3, price: 4.99 },
            { menu_id: 2, menu_name: 'Caesar Salad', quantity: 1, price: 12.99 }
        ],
        notes: ''
    },
    {
        id: 'ORD-004',
        customer_name: 'Dewi Kartika',
        customer_phone: '081234567893',
        order_time: '2024-01-15 13:30:00',
        status: 'pending',
        total_amount: 95000,
        items: [
            { menu_id: 1, menu_name: 'Grilled Salmon', quantity: 1, price: 24.99 },
            { menu_id: 3, menu_name: 'Margherita Pizza', quantity: 1, price: 18.99 },
            { menu_id: 4, menu_name: 'Chocolate Cake', quantity: 1, price: 8.99 }
        ],
        notes: 'Salmon medium rare'
    },
    {
        id: 'ORD-005',
        customer_name: 'Rizki Pratama',
        customer_phone: '081234567894',
        order_time: '2024-01-15 14:45:00',
        status: 'confirmed',
        total_amount: 180000,
        items: [
            { menu_id: 1, menu_name: 'Grilled Salmon', quantity: 3, price: 24.99 },
            { menu_id: 2, menu_name: 'Caesar Salad', quantity: 2, price: 12.99 },
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 4, price: 4.99 }
        ],
        notes: 'Untuk meeting kantor'
    },
    {
        id: 'ORD-006',
        customer_name: 'Maya Sari',
        customer_phone: '081234567895',
        order_time: '2024-01-15 15:20:00',
        status: 'cancelled',
        total_amount: 65000,
        items: [
            { menu_id: 3, menu_name: 'Margherita Pizza', quantity: 1, price: 18.99 },
            { menu_id: 4, menu_name: 'Chocolate Cake', quantity: 1, price: 8.99 }
        ],
        notes: 'Customer cancel karena ada urusan mendadak'
    },
    {
        id: 'ORD-007',
        customer_name: 'Fajar Nugroho',
        customer_phone: '081234567896',
        order_time: '2024-01-15 16:10:00',
        status: 'pending',
        total_amount: 110000,
        items: [
            { menu_id: 1, menu_name: 'Grilled Salmon', quantity: 2, price: 24.99 },
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 2, price: 4.99 }
        ],
        notes: ''
    },
    {
        id: 'ORD-008',
        customer_name: 'Indah Permata',
        customer_phone: '081234567897',
        order_time: '2024-01-15 17:00:00',
        status: 'completed',
        total_amount: 75000,
        items: [
            { menu_id: 2, menu_name: 'Caesar Salad', quantity: 2, price: 12.99 },
            { menu_id: 4, menu_name: 'Chocolate Cake', quantity: 1, price: 8.99 },
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 2, price: 4.99 }
        ],
        notes: ''
    },
    {
        id: 'ORD-009',
        customer_name: 'Hendra Kurniawan',
        customer_phone: '081234567898',
        order_time: '2024-01-15 18:30:00',
        status: 'confirmed',
        total_amount: 140000,
        items: [
            { menu_id: 3, menu_name: 'Margherita Pizza', quantity: 2, price: 18.99 },
            { menu_id: 1, menu_name: 'Grilled Salmon', quantity: 1, price: 24.99 },
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 3, price: 4.99 }
        ],
        notes: 'Pizza thin crust'
    },
    {
        id: 'ORD-010',
        customer_name: 'Lina Susanti',
        customer_phone: '081234567899',
        order_time: '2024-01-15 19:15:00',
        status: 'pending',
        total_amount: 55000,
        items: [
            { menu_id: 4, menu_name: 'Chocolate Cake', quantity: 2, price: 8.99 },
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 2, price: 4.99 }
        ],
        notes: 'Cake untuk ulang tahun anak'
    },
    {
        id: 'ORD-011',
        customer_name: 'Agus Setiawan',
        customer_phone: '081234567800',
        order_time: '2024-01-14 20:00:00',
        status: 'completed',
        total_amount: 90000,
        items: [
            { menu_id: 1, menu_name: 'Grilled Salmon', quantity: 1, price: 24.99 },
            { menu_id: 2, menu_name: 'Caesar Salad', quantity: 1, price: 12.99 },
            { menu_id: 3, menu_name: 'Margherita Pizza', quantity: 1, price: 18.99 }
        ],
        notes: ''
    },
    {
        id: 'ORD-012',
        customer_name: 'Rina Wulandari',
        customer_phone: '081234567801',
        order_time: '2024-01-14 21:30:00',
        status: 'confirmed',
        total_amount: 200000,
        items: [
            { menu_id: 1, menu_name: 'Grilled Salmon', quantity: 4, price: 24.99 },
            { menu_id: 2, menu_name: 'Caesar Salad', quantity: 2, price: 12.99 },
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 6, price: 4.99 }
        ],
        notes: 'Untuk acara keluarga besar'
    },
    {
        id: 'ORD-013',
        customer_name: 'Bambang Sutrisno',
        customer_phone: '081234567802',
        order_time: '2024-01-14 22:15:00',
        status: 'completed',
        total_amount: 120000,
        items: [
            { menu_id: 3, menu_name: 'Margherita Pizza', quantity: 2, price: 18.99 },
            { menu_id: 4, menu_name: 'Chocolate Cake', quantity: 2, price: 8.99 },
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 4, price: 4.99 }
        ],
        notes: ''
    },
    {
        id: 'ORD-014',
        customer_name: 'Sari Dewi',
        customer_phone: '081234567803',
        order_time: '2024-01-14 23:00:00',
        status: 'pending',
        total_amount: 85000,
        items: [
            { menu_id: 2, menu_name: 'Caesar Salad', quantity: 2, price: 12.99 },
            { menu_id: 4, menu_name: 'Chocolate Cake', quantity: 1, price: 8.99 },
            { menu_id: 5, menu_name: 'Cappuccino', quantity: 3, price: 4.99 }
        ],
        notes: 'Salad tanpa crouton'
    },
    {
        id: 'ORD-015',
        customer_name: 'Tono Wijaya',
        customer_phone: '081234567804',
        order_time: '2024-01-14 23:45:00',
        status: 'cancelled',
        total_amount: 95000,
        items: [
            { menu_id: 1, menu_name: 'Grilled Salmon', quantity: 1, price: 24.99 },
            { menu_id: 3, menu_name: 'Margherita Pizza', quantity: 1, price: 18.99 }
        ],
        notes: 'Restoran sudah tutup'
    }
];

// Mock stock data for orders page
const mockOrderStocks: MenuStock[] = [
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
        menu_id: 3,
        date: '2025-01-24',
        daily_quota: 20,
        sold_count: 3,
        remaining_count: 17,
        is_sold_out: false,
        auto_close_enabled: true
    },
    {
        menu_id: 4,
        date: '2025-01-24',
        daily_quota: 15,
        sold_count: 2,
        remaining_count: 13,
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
    }
];

export default function Orders() {
    const [orders, setOrders] = useState(mockOrders);
    const [menuStocks, setMenuStocks] = useState<MenuStock[]>(mockOrderStocks);
    const [selectedOrder, setSelectedOrder] = useState<any>(null);
    const [isOrderDetailSheetOpen, setIsOrderDetailSheetOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [dateFilter, setDateFilter] = useState('today');

    // Filter orders berdasarkan search, status, dan tanggal
    const filteredOrders = orders.filter(order => {
        const matchesSearch = 
            order.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer_phone.includes(searchQuery) ||
            order.id.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        
        const orderDate = new Date(order.order_time);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        
        let matchesDate = true;
        if (dateFilter === 'today') {
            matchesDate = orderDate.toDateString() === today.toDateString();
        } else if (dateFilter === 'yesterday') {
            matchesDate = orderDate.toDateString() === yesterday.toDateString();
        }
        
        return matchesSearch && matchesStatus && matchesDate;
    });

    // Hitung statistik
    const today = new Date();
    const todayOrders = orders.filter(order => 
        new Date(order.order_time).toDateString() === today.toDateString()
    );
    
    const stats = {
        totalToday: todayOrders.length,
        pending: orders.filter(order => order.status === 'pending').length,
        confirmed: orders.filter(order => order.status === 'confirmed').length,
        completed: orders.filter(order => order.status === 'completed').length,
        cancelled: orders.filter(order => order.status === 'cancelled').length
    };

    // Hitung rekapitulasi item untuk persiapan
    const preparationItems = orders
        .filter(order => order.status === 'pending' || order.status === 'confirmed')
        .flatMap(order => order.items)
        .reduce((acc: any, item: any) => {
            const key = item.menu_name;
            if (acc[key]) {
                acc[key] += item.quantity;
            } else {
                acc[key] = item.quantity;
            }
            return acc;
        }, {});

    const handleViewOrder = (order: any) => {
        setSelectedOrder(order);
        setIsOrderDetailSheetOpen(true);
    };

    const handleStatusChange = (orderId: string, newStatus: string) => {
        setOrders(orders.map(order => 
            order.id === orderId ? { ...order, status: newStatus } : order
        ));
    };

    // Stock management functions
    const getMenuItemStock = (menuId: number): MenuStock | undefined => {
        const today = new Date().toISOString().split('T')[0];
        return getStockForMenuItemUtil(menuId, today, menuStocks);
    };

    const handleOrderConfirmation = (orderId: string) => {
        const order = orders.find(o => o.id === orderId);
        if (!order) return;

        // Check stock availability before confirming
        const stockIssues: string[] = [];
        
        order.items.forEach((item: any) => {
            const stock = getMenuItemStock(item.menu_id);
            if (stock && stock.remaining_count < item.quantity) {
                stockIssues.push(`${item.menu_name}: Hanya ${stock.remaining_count} tersisa, dibutuhkan ${item.quantity}`);
            }
        });

        if (stockIssues.length > 0) {
            alert(`Stok tidak mencukupi:\n${stockIssues.join('\n')}`);
            return;
        }

        // Deduct stock and confirm order
        setMenuStocks(prevStocks => 
            prevStocks.map(stock => {
                const orderItem = order.items.find((item: any) => item.menu_id === stock.menu_id);
                if (orderItem) {
                    return deductStock(stock, orderItem.quantity);
                }
                return stock;
            })
        );

        handleStatusChange(orderId, 'confirmed');
    };

    const isItemAvailable = (menuId: number, quantity: number): boolean => {
        const stock = getMenuItemStock(menuId);
        if (!stock) return true; // No quota set, always available
        return stock.remaining_count >= quantity && !stock.is_sold_out;
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
        }).format(amount);
    };

    const formatDateTime = (dateTime: string) => {
        const date = new Date(dateTime);
        return date.toLocaleString('id-ID', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusBadge = (status: string) => {
        const statusConfig = {
            pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300' },
            confirmed: { label: 'Dikonfirmasi', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300' },
            completed: { label: 'Selesai', color: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300' },
            cancelled: { label: 'Dibatalkan', color: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300' }
        };
        
        const config = statusConfig[status as keyof typeof statusConfig];
        return (
            <Badge className={config.color}>
                {config.label}
            </Badge>
        );
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending': return Clock;
            case 'confirmed': return CheckCircle;
            case 'completed': return CheckCircle;
            case 'cancelled': return XCircle;
            default: return Clock;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Order Management" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center justify-between pb-2">
                    <div>
                        <h1 className="text-2xl font-bold">Order Management</h1>
                        <p className="text-muted-foreground">
                            Kelola semua pesanan yang masuk
                        </p>
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Hari Ini</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.totalToday}</div>
                            <p className="text-xs text-muted-foreground">
                                pesanan masuk hari ini
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending</CardTitle>
                            <Clock className="h-4 w-4 text-yellow-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.pending}</div>
                            <p className="text-xs text-muted-foreground">
                                menunggu konfirmasi
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Dikonfirmasi</CardTitle>
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.confirmed}</div>
                            <p className="text-xs text-muted-foreground">
                                sedang diproses
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Selesai</CardTitle>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.completed}</div>
                            <p className="text-xs text-muted-foreground">
                                pesanan selesai
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Preparation Summary */}
                {Object.keys(preparationItems).length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <ChefHat className="h-5 w-5" />
                                <span>Rekapitulasi Persiapan</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                                {Object.entries(preparationItems).map(([menuName, quantity]) => (
                                    <div key={menuName} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                                        <span className="font-medium">{menuName}</span>
                                        <Badge variant="secondary">
                                            {quantity} porsi
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Filters */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Filter className="h-5 w-5" />
                            <span>Filter Pesanan</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-4 md:flex-row md:items-center">
                            <div className="flex-1">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        placeholder="Cari nama customer, nomor telepon, atau order ID..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="confirmed">Dikonfirmasi</SelectItem>
                                        <SelectItem value="completed">Selesai</SelectItem>
                                        <SelectItem value="cancelled">Dibatalkan</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Select value={dateFilter} onValueChange={setDateFilter}>
                                    <SelectTrigger className="w-[140px]">
                                        <SelectValue placeholder="Tanggal" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="today">Hari Ini</SelectItem>
                                        <SelectItem value="yesterday">Kemarin</SelectItem>
                                        <SelectItem value="all">Semua</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Orders Table */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <ShoppingCart className="h-5 w-5" />
                            <span>Daftar Pesanan ({filteredOrders.length})</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {filteredOrders.length > 0 ? (
                            <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Order ID</TableHead>
                                            <TableHead>Waktu Pesanan</TableHead>
                                            <TableHead>Customer</TableHead>
                                            <TableHead>Items</TableHead>
                                            <TableHead>Total</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredOrders.map((order) => (
                                            <TableRow key={order.id}>
                                                <TableCell>
                                                    <div className="font-medium">{order.id}</div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="text-sm">{formatDateTime(order.order_time)}</div>
                                                </TableCell>
                                                <TableCell>
                                                    <div>
                                                        <div className="font-medium">{order.customer_name}</div>
                                                        <div className="text-sm text-muted-foreground">{order.customer_phone}</div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="text-sm">
                                                        {order.items.length > 1 
                                                            ? `${order.items[0].menu_name} +${order.items.length - 1} lainnya`
                                                            : order.items[0].menu_name
                                                        }
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="font-medium">{formatCurrency(order.total_amount)}</div>
                                                </TableCell>
                                                <TableCell>
                                                    {getStatusBadge(order.status)}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex items-center justify-end space-x-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleViewOrder(order)}
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                        {order.status === 'pending' && (
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => handleOrderConfirmation(order.id)}
                                                            >
                                                                Konfirmasi
                                                            </Button>
                                                        )}
                                                        {order.status === 'confirmed' && (
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => handleStatusChange(order.id, 'completed')}
                                                            >
                                                                Selesai
                                                            </Button>
                                                        )}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12">
                                <ShoppingCart className="h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-semibold mb-2">Tidak ada pesanan</h3>
                                <p className="text-muted-foreground text-center">
                                    {searchQuery || statusFilter !== 'all' || dateFilter !== 'all'
                                        ? 'Tidak ada pesanan yang sesuai dengan filter'
                                        : 'Belum ada pesanan yang masuk'
                                    }
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Order Detail Sheet */}
                <Sheet open={isOrderDetailSheetOpen} onOpenChange={setIsOrderDetailSheetOpen}>
                    <SheetContent className="w-[400px] sm:w-[540px]">
                        <SheetHeader className="pb-4">
                            <SheetTitle>Detail Pesanan</SheetTitle>
                            <SheetDescription>
                                Informasi lengkap pesanan customer.
                            </SheetDescription>
                        </SheetHeader>
                        {selectedOrder && (
                            <div className="space-y-4">
                                {/* Order Info */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-base">Informasi Pesanan</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="flex items-center space-x-3">
                                            <Package className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <div>
                                                <div className="font-medium">{selectedOrder.id}</div>
                                                <div className="text-sm text-muted-foreground">Order ID</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <div>
                                                <div className="font-medium">{formatDateTime(selectedOrder.order_time)}</div>
                                                <div className="text-sm text-muted-foreground">Waktu Pesanan</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <DollarSign className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <div>
                                                <div className="font-medium">{formatCurrency(selectedOrder.total_amount)}</div>
                                                <div className="text-sm text-muted-foreground">Total Pembayaran</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            {(() => {
                                                const StatusIcon = getStatusIcon(selectedOrder.status);
                                                return <StatusIcon className="h-4 w-4 text-muted-foreground flex-shrink-0" />;
                                            })()}
                                            <div>
                                                {getStatusBadge(selectedOrder.status)}
                                                <div className="text-sm text-muted-foreground">Status Pesanan</div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Customer Info */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-base">Informasi Customer</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="flex items-center space-x-3">
                                            <User className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <div>
                                                <div className="font-medium">{selectedOrder.customer_name}</div>
                                                <div className="text-sm text-muted-foreground">Nama Customer</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <div>
                                                <div className="font-medium">{selectedOrder.customer_phone}</div>
                                                <div className="text-sm text-muted-foreground">Nomor Telepon</div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Order Items */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-base">Item Pesanan</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            {selectedOrder.items.map((item: any, index: number) => {
                                                const stock = getMenuItemStock(item.menu_id);
                                                const isAvailable = isItemAvailable(item.menu_id, item.quantity);
                                                return (
                                                    <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                                                        <div className="flex-1">
                                                            <div className="font-medium flex items-center gap-2">
                                                                {item.menu_name}
                                                                {stock && (
                                                                    <Badge 
                                                                        variant="outline" 
                                                                        className={
                                                                            !isAvailable 
                                                                                ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                                                                                : stock.remaining_count < stock.daily_quota * 0.2
                                                                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
                                                                                : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
                                                                        }
                                                                    >
                                                                        {!isAvailable ? (
                                                                            <>
                                                                                <XCircle className="h-3 w-3 mr-1" />
                                                                                Stok Habis
                                                                            </>
                                                                        ) : stock.remaining_count < stock.daily_quota * 0.2 ? (
                                                                            <>
                                                                                <AlertTriangle className="h-3 w-3 mr-1" />
                                                                                Stok Menipis
                                                                            </>
                                                                        ) : (
                                                                            <>
                                                                                <Package className="h-3 w-3 mr-1" />
                                                                                {stock.remaining_count}/{stock.daily_quota} tersisa
                                                                            </>
                                                                        )}
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                            <div className="text-sm text-muted-foreground">
                                                                {formatCurrency(item.price * 1000)} × {item.quantity}
                                                            </div>
                                                            {stock && !isAvailable && (
                                                                <div className="text-xs text-red-600 flex items-center gap-1 mt-1">
                                                                    <AlertTriangle className="h-3 w-3" />
                                                                    Stok tidak mencukupi untuk pesanan ini
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="text-right">
                                                            <div className="font-medium">
                                                                {formatCurrency(item.price * item.quantity * 1000)}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                            <Separator />
                                            <div className="flex items-center justify-between py-2">
                                                <div className="font-semibold">Total</div>
                                                <div className="font-semibold">{formatCurrency(selectedOrder.total_amount)}</div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Notes */}
                                {selectedOrder.notes && (
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="text-base">Catatan Khusus</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm">{selectedOrder.notes}</p>
                                        </CardContent>
                                    </Card>
                                )}

                                {/* Actions */}
                                <div className="flex space-x-2 pt-2">
                                    {selectedOrder.status === 'pending' && (
                                        <Button 
                                            onClick={() => {
                                                handleOrderConfirmation(selectedOrder.id);
                                                setIsOrderDetailSheetOpen(false);
                                            }}
                                            className="flex-1"
                                        >
                                            Konfirmasi Pesanan
                                        </Button>
                                    )}
                                    {selectedOrder.status === 'confirmed' && (
                                        <Button 
                                            onClick={() => {
                                                handleStatusChange(selectedOrder.id, 'completed');
                                                setIsOrderDetailSheetOpen(false);
                                            }}
                                            className="flex-1"
                                        >
                                            Tandai Selesai
                                        </Button>
                                    )}
                                </div>
                            </div>
                        )}
                    </SheetContent>
                </Sheet>
            </div>
        </AppLayout>
    );
}
