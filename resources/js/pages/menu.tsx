import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { menu } from '@/routes';
import { type BreadcrumbItem, type MenuItem, type VisibilitySchedule, type MenuStock, type MenuAvailabilityType } from '@/types';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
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
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MenuVisibilityBadge } from '@/components/menu/menu-visibility-badge';
import { DailyMenuCalendar } from '@/components/menu/daily-menu-calendar';
import { MenuScheduleDialog } from '@/components/menu/menu-schedule-dialog';
import { MenuAvailabilitySelector } from '@/components/menu/menu-availability-selector';
import { StockStatusBadge } from '@/components/menu/stock-status-badge';
import { StockManagementDialog } from '@/components/menu/stock-management-dialog';
import { StockQuickActions } from '@/components/menu/stock-quick-actions';
import { StockOverviewCard } from '@/components/menu/stock-overview-card';
import { 
    getStockForMenuItem as getStockForMenuItemUtil, 
    deductStock, 
    createStockEntry,
    formatStockDisplay 
} from '@/lib/stock-utils';
import { 
    Plus, 
    Search, 
    Eye, 
    Edit, 
    Trash2, 
    Utensils,
    Tag,
    Star,
    DollarSign,
    Calendar,
    ChefHat,
    Coffee,
    Pizza,
    IceCream,
    Wine,
    Apple,
    Package,
    BarChart3,
    RotateCcw
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Menu',
        href: menu().url,
    },
];

// Mock data for menu items
const mockMenuItems = [
    {
        id: 1,
        name: 'Nasi Goreng Spesial',
        description: 'Nasi goreng dengan telur, ayam, dan sayuran segar',
        price: 25000,
        category_id: 1,
        is_best_seller: true,
        is_visible: true,
        availability_type: 'always' as const,
        created_at: '2024-01-15',
    },
    {
        id: 2,
        name: 'Soto Ayam',
        description: 'Soto ayam dengan kuah kuning yang segar dan nikmat',
        price: 20000,
        category_id: 1,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'scheduled' as const,
        visibility_schedule: [
            { date: '2025-01-24', is_visible: true },
            { date: '2025-01-25', is_visible: true },
            { date: '2025-01-26', is_visible: false },
            { date: '2025-01-27', is_visible: true },
            { date: '2025-01-28', is_visible: false },
        ],
        created_at: '2024-01-20',
    },
    {
        id: 3,
        name: 'Gado-Gado',
        description: 'Sayuran segar dengan saus kacang yang lezat',
        price: 18000,
        category_id: 2,
        is_best_seller: false,
        is_visible: false,
        availability_type: 'hidden' as const,
        created_at: '2024-02-01',
    },
    {
        id: 4,
        name: 'Rendang Daging',
        description: 'Daging sapi yang dimasak dengan bumbu rempah khas Padang',
        price: 35000,
        category_id: 1,
        is_best_seller: true,
        is_visible: true,
        availability_type: 'scheduled' as const,
        visibility_schedule: [
            { date: '2025-01-24', is_visible: false },
            { date: '2025-01-25', is_visible: true },
            { date: '2025-01-26', is_visible: true },
            { date: '2025-01-27', is_visible: false },
            { date: '2025-01-28', is_visible: true },
        ],
        created_at: '2024-02-10',
    },
    {
        id: 5,
        name: 'Es Teh Manis',
        description: 'Teh manis dingin yang menyegarkan',
        price: 8000,
        category_id: 5,
        is_best_seller: true,
        is_visible: true,
        availability_type: 'always' as const,
        created_at: '2024-02-15',
    },
    {
        id: 6,
        name: 'Ayam Bakar',
        description: 'Ayam bakar dengan bumbu kecap yang meresap',
        price: 28000,
        category_id: 1,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'scheduled' as const,
        visibility_schedule: [
            { date: '2025-01-24', is_visible: true },
            { date: '2025-01-25', is_visible: false },
            { date: '2025-01-26', is_visible: true },
            { date: '2025-01-27', is_visible: true },
            { date: '2025-01-28', is_visible: false },
        ],
        created_at: '2024-02-20',
    },
    {
        id: 7,
        name: 'Tempe Goreng',
        description: 'Tempe goreng renyah dengan sambal terasi',
        price: 12000,
        category_id: 2,
        is_best_seller: false,
        is_visible: false,
        availability_type: 'hidden' as const,
        created_at: '2024-02-25',
    },
    {
        id: 8,
        name: 'Es Jeruk',
        description: 'Jeruk segar dengan es batu yang menyegarkan',
        price: 10000,
        category_id: 5,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'always' as const,
        created_at: '2024-03-01',
    },
];

// Mock data for menu stocks
const mockMenuStocks: MenuStock[] = [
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

// Mock data for categories
const mockCategories = [
    {
        id: 1,
        name: 'Makanan Utama',
        icon: 'ChefHat',
        color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
        menu_count: 4,
        created_at: '2024-01-15',
    },
    {
        id: 2,
        name: 'Makanan Pendamping',
        icon: 'Apple',
        color: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
        menu_count: 2,
        created_at: '2024-01-20',
    },
    {
        id: 3,
        name: 'Pizza',
        icon: 'Pizza',
        color: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
        menu_count: 0,
        created_at: '2024-02-01',
    },
    {
        id: 4,
        name: 'Dessert',
        icon: 'IceCream',
        color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
        menu_count: 0,
        created_at: '2024-02-10',
    },
    {
        id: 5,
        name: 'Minuman',
        icon: 'Coffee',
        color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
        menu_count: 2,
        created_at: '2024-02-15',
    },
];

const iconMap = {
    ChefHat,
    Apple,
    Pizza,
    IceCream,
    Coffee,
    Wine,
    Utensils,
    Tag,
};

export default function Menu() {
    // Menu items state
    const [menuItems, setMenuItems] = useState<any[]>(mockMenuItems);
    const [menuSearchQuery, setMenuSearchQuery] = useState('');
    const [selectedMenuItem, setSelectedMenuItem] = useState<any>(null);
    const [isAddMenuDialogOpen, setIsAddMenuDialogOpen] = useState(false);
    const [isEditMenuDialogOpen, setIsEditMenuDialogOpen] = useState(false);
    const [isDeleteMenuDialogOpen, setIsDeleteMenuDialogOpen] = useState(false);
    const [isMenuDetailSheetOpen, setIsMenuDetailSheetOpen] = useState(false);
    const [menuFormData, setMenuFormData] = useState({
        name: '',
        description: '',
        price: '',
        category_id: '',
        is_best_seller: false,
        is_visible: true,
        availability_type: 'always' as const,
    });
    const [menuFormErrors, setMenuFormErrors] = useState<any>({});

    // Stock management state
    const [menuStocks, setMenuStocks] = useState<MenuStock[]>(mockMenuStocks);
    const [isStockDialogOpen, setIsStockDialogOpen] = useState(false);
    const [selectedMenuForStock, setSelectedMenuForStock] = useState<MenuItem | null>(null);
    const [stockFilter, setStockFilter] = useState<'all' | 'available' | 'low' | 'sold-out'>('all');

    // Categories state
    const [categories, setCategories] = useState(mockCategories);
    const [categorySearchQuery, setCategorySearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<any>(null);
    const [isAddCategoryDialogOpen, setIsAddCategoryDialogOpen] = useState(false);
    const [isEditCategoryDialogOpen, setIsEditCategoryDialogOpen] = useState(false);
    const [isDeleteCategoryDialogOpen, setIsDeleteCategoryDialogOpen] = useState(false);
    const [isCategoryDetailSheetOpen, setIsCategoryDetailSheetOpen] = useState(false);
    const [categoryFormData, setCategoryFormData] = useState({
        name: '',
        icon: '',
        color: '',
    });
    const [categoryFormErrors, setCategoryFormErrors] = useState<any>({});

    // Daily menu and visibility state
    const [selectedDate, setSelectedDate] = useState(() => {
        return new Date().toISOString().split('T')[0];
    });
    const [isScheduleDialogOpen, setIsScheduleDialogOpen] = useState(false);
    const [selectedMenuItemForSchedule, setSelectedMenuItemForSchedule] = useState<MenuItem | null>(null);

    // Filter menu items based on search query
    const filteredMenuItems = menuItems.filter(item =>
        item.name.toLowerCase().includes(menuSearchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(menuSearchQuery.toLowerCase()) ||
        categories.find(cat => cat.id === item.category_id)?.name.toLowerCase().includes(menuSearchQuery.toLowerCase())
    );

    // Filter categories based on search query
    const filteredCategories = categories.filter(category =>
        category.name.toLowerCase().includes(categorySearchQuery.toLowerCase())
    );

    // Menu item handlers
    const handleAddMenuItem = () => {
        setMenuFormData({
            name: '',
            description: '',
            price: '',
            category_id: '',
            is_best_seller: false,
            is_visible: true,
            availability_type: 'always' as const,
        });
        setMenuFormErrors({});
        setIsAddMenuDialogOpen(true);
    };

    const handleEditMenuItem = (item: any) => {
        setSelectedMenuItem(item);
        setMenuFormData({
            name: item.name,
            description: item.description,
            price: item.price.toString(),
            category_id: item.category_id.toString(),
            is_best_seller: item.is_best_seller,
            is_visible: item.is_visible,
            availability_type: item.availability_type,
        });
        setMenuFormErrors({});
        setIsEditMenuDialogOpen(true);
    };

    const handleDeleteMenuItem = (item: any) => {
        setSelectedMenuItem(item);
        setIsDeleteMenuDialogOpen(true);
    };

    const handleViewMenuItem = (item: any) => {
        setSelectedMenuItem(item);
        setIsMenuDetailSheetOpen(true);
    };

    // Stock management handlers
    const handleSetStockQuota = (menuItem: MenuItem) => {
        setSelectedMenuForStock(menuItem);
        setIsStockDialogOpen(true);
    };

    const handleSaveStock = (stock: MenuStock) => {
        setMenuStocks(prevStocks => {
            const existingIndex = prevStocks.findIndex(s => 
                s.menu_id === stock.menu_id && s.date === stock.date
            );
            
            if (existingIndex >= 0) {
                // Update existing stock
                const updated = [...prevStocks];
                updated[existingIndex] = stock;
                return updated;
            } else {
                // Add new stock
                return [...prevStocks, stock];
            }
        });
    };

    const handleResetStock = (menuItem: MenuItem) => {
        setMenuStocks(prevStocks => 
            prevStocks.map(stock => 
                stock.menu_id === menuItem.id 
                    ? { ...stock, sold_count: 0, remaining_count: stock.daily_quota, is_sold_out: false }
                    : stock
            )
        );
    };

    const handleViewStockHistory = (menuItem: MenuItem) => {
        // Placeholder for future stock history feature
        console.log('View stock history for:', menuItem.name);
    };

    // Get stock for a menu item
    const getMenuItemStock = (menuItem: MenuItem): MenuStock | undefined => {
        const today = new Date().toISOString().split('T')[0];
        return getStockForMenuItemUtil(menuItem.id, today, menuStocks);
    };

    // Filter menu items based on stock filter
    const getFilteredMenuItems = () => {
        let filtered = filteredMenuItems;
        
        if (stockFilter !== 'all') {
            filtered = filtered.filter(item => {
                const stock = getMenuItemStock(item);
                if (!stock) return stockFilter === 'available'; // No quota = available
                
                switch (stockFilter) {
                    case 'available':
                        return !stock.is_sold_out && stock.remaining_count > stock.daily_quota * 0.2;
                    case 'low':
                        return !stock.is_sold_out && stock.remaining_count <= stock.daily_quota * 0.2 && stock.remaining_count > 0;
                    case 'sold-out':
                        return stock.is_sold_out || stock.remaining_count === 0;
                    default:
                        return true;
                }
            });
        }
        
        return filtered;
    };

    const validateMenuForm = () => {
        const errors: any = {};
        
        if (!menuFormData.name.trim()) {
            errors.name = 'Menu name is required';
        }
        
        if (!menuFormData.description.trim()) {
            errors.description = 'Description is required';
        }
        
        if (!menuFormData.price || parseFloat(menuFormData.price) <= 0) {
            errors.price = 'Valid price is required';
        }
        
        if (!menuFormData.category_id) {
            errors.category_id = 'Category is required';
        }
        
        return errors;
    };

    const handleSaveMenuItem = () => {
        const errors = validateMenuForm();
        if (Object.keys(errors).length > 0) {
            setMenuFormErrors(errors);
            return;
        }

        if (isAddMenuDialogOpen) {
            const newMenuItem = {
                id: Math.max(...menuItems.map(item => item.id)) + 1,
                name: menuFormData.name,
                description: menuFormData.description,
                price: parseFloat(menuFormData.price),
                category_id: parseInt(menuFormData.category_id),
                is_best_seller: menuFormData.is_best_seller,
                is_visible: menuFormData.is_visible,
                availability_type: menuFormData.availability_type,
                created_at: new Date().toISOString().split('T')[0],
            };
            setMenuItems([...menuItems, newMenuItem]);
            setIsAddMenuDialogOpen(false);
        } else {
            const updatedMenuItems = menuItems.map(item =>
                item.id === selectedMenuItem.id
                    ? { 
                        ...item, 
                        name: menuFormData.name, 
                        description: menuFormData.description, 
                        price: parseFloat(menuFormData.price),
                        category_id: parseInt(menuFormData.category_id),
                        is_best_seller: menuFormData.is_best_seller,
                        is_visible: menuFormData.is_visible,
                        availability_type: menuFormData.availability_type,
                    }
                    : item
            );
            setMenuItems(updatedMenuItems);
            setIsEditMenuDialogOpen(false);
        }
        
        setMenuFormData({
            name: '',
            description: '',
            price: '',
            category_id: '',
            is_best_seller: false,
            is_visible: true,
            availability_type: 'always' as const,
        });
        setMenuFormErrors({});
    };

    const confirmDeleteMenuItem = () => {
        const updatedMenuItems = menuItems.filter(item => item.id !== selectedMenuItem.id);
        setMenuItems(updatedMenuItems);
        setIsDeleteMenuDialogOpen(false);
        setSelectedMenuItem(null);
    };

    // Category handlers
    const handleAddCategory = () => {
        setCategoryFormData({
            name: '',
            icon: '',
            color: '',
        });
        setCategoryFormErrors({});
        setIsAddCategoryDialogOpen(true);
    };

    const handleEditCategory = (category: any) => {
        setSelectedCategory(category);
        setCategoryFormData({
            name: category.name,
            icon: category.icon,
            color: category.color,
        });
        setCategoryFormErrors({});
        setIsEditCategoryDialogOpen(true);
    };

    const handleDeleteCategory = (category: any) => {
        setSelectedCategory(category);
        setIsDeleteCategoryDialogOpen(true);
    };

    const handleViewCategory = (category: any) => {
        setSelectedCategory(category);
        setIsCategoryDetailSheetOpen(true);
    };

    const validateCategoryForm = () => {
        const errors: any = {};
        
        if (!categoryFormData.name.trim()) {
            errors.name = 'Category name is required';
        }
        
        if (!categoryFormData.icon) {
            errors.icon = 'Icon is required';
        }
        
        if (!categoryFormData.color) {
            errors.color = 'Color is required';
        }
        
        return errors;
    };

    const handleSaveCategory = () => {
        const errors = validateCategoryForm();
        if (Object.keys(errors).length > 0) {
            setCategoryFormErrors(errors);
            return;
        }

        if (isAddCategoryDialogOpen) {
            const newCategory = {
                id: Math.max(...categories.map(cat => cat.id)) + 1,
                name: categoryFormData.name,
                icon: categoryFormData.icon,
                color: categoryFormData.color,
                menu_count: 0,
                created_at: new Date().toISOString().split('T')[0],
            };
            setCategories([...categories, newCategory]);
            setIsAddCategoryDialogOpen(false);
        } else {
            const updatedCategories = categories.map(category =>
                category.id === selectedCategory.id
                    ? { 
                        ...category, 
                        name: categoryFormData.name, 
                        icon: categoryFormData.icon,
                        color: categoryFormData.color
                    }
                    : category
            );
            setCategories(updatedCategories);
            setIsEditCategoryDialogOpen(false);
        }
        
        setCategoryFormData({
            name: '',
            icon: '',
            color: '',
        });
        setCategoryFormErrors({});
    };

    const confirmDeleteCategory = () => {
        const updatedCategories = categories.filter(category => category.id !== selectedCategory.id);
        setCategories(updatedCategories);
        setIsDeleteCategoryDialogOpen(false);
        setSelectedCategory(null);
    };

    const getCategoryById = (id: number) => {
        return categories.find(cat => cat.id === id);
    };

    const getIconComponent = (iconName: string) => {
        const IconComponent = iconMap[iconName as keyof typeof iconMap];
        return IconComponent || Utensils;
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    // Visibility helper functions
    const isMenuItemVisibleOnDate = (item: MenuItem, date: string) => {
        if (item.availability_type === 'always') {
            return item.is_visible;
        }
        if (item.availability_type === 'hidden') {
            return false;
        }
        if (item.availability_type === 'scheduled' && item.visibility_schedule) {
            const scheduleItem = item.visibility_schedule.find(s => s.date === date);
            return scheduleItem ? scheduleItem.is_visible : false;
        }
        return false;
    };

    const getMenuItemsForDate = (date: string) => {
        return menuItems.filter(item => isMenuItemVisibleOnDate(item, date));
    };

    const toggleMenuItemVisibility = (item: MenuItem) => {
        const updatedItems = menuItems.map(menuItem =>
            menuItem.id === item.id
                ? {
                    ...menuItem,
                    is_visible: !menuItem.is_visible,
                    availability_type: !menuItem.is_visible ? 'always' : 'hidden'
                }
                : menuItem
        );
        setMenuItems(updatedItems);
    };

    const handleScheduleMenuItem = (item: MenuItem) => {
        setSelectedMenuItemForSchedule(item);
        setIsScheduleDialogOpen(true);
    };

    const handleSaveSchedule = (item: MenuItem, schedule: VisibilitySchedule[]) => {
        const updatedItems = menuItems.map(menuItem =>
            menuItem.id === item.id
                ? {
                    ...menuItem,
                    availability_type: schedule.length > 0 ? 'scheduled' : 'always',
                    visibility_schedule: schedule
                }
                : menuItem
        );
        setMenuItems(updatedItems);
    };

    const EmptyMenuState = () => (
        <div className="flex flex-col items-center justify-center py-12">
            <Utensils className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">
                {menuSearchQuery ? 'No menu items found' : 'No menu items yet'}
            </h3>
            <p className="text-muted-foreground text-center mb-4">
                {menuSearchQuery 
                    ? 'Try adjusting your search criteria'
                    : 'Get started by adding your first menu item'
                }
            </p>
            {!menuSearchQuery && (
                <Button onClick={handleAddMenuItem}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Menu Item
                </Button>
            )}
        </div>
    );

    const EmptyCategoryState = () => (
        <div className="flex flex-col items-center justify-center py-12">
            <Tag className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">
                {categorySearchQuery ? 'No categories found' : 'No categories yet'}
            </h3>
            <p className="text-muted-foreground text-center mb-4">
                {categorySearchQuery 
                    ? 'Try adjusting your search criteria'
                    : 'Get started by adding your first category'
                }
            </p>
            {!categorySearchQuery && (
                <Button onClick={handleAddCategory}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Category
                </Button>
            )}
        </div>
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Menu Management" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center justify-between pb-2">
                    <div>
                        <h1 className="text-2xl font-bold">Menu Management</h1>
                        <p className="text-muted-foreground">
                            Manage your restaurant menu and categories
                        </p>
                    </div>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="menu" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="menu">Restaurant Menu</TabsTrigger>
                        <TabsTrigger value="stock">Stock Management</TabsTrigger>
                        <TabsTrigger value="daily">Daily Menu</TabsTrigger>
                        <TabsTrigger value="categories">Menu Categories</TabsTrigger>
                    </TabsList>

                    {/* Restaurant Menu Tab */}
                    <TabsContent value="menu" className="space-y-6">
                        {/* Menu Header */}
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">Restaurant Menu</h2>
                                <p className="text-muted-foreground">
                                    Manage your menu items
                                </p>
                            </div>
                            <Button onClick={handleAddMenuItem}>
                                <Plus className="h-4 w-4 mr-2" />
                                Add Menu Item
                            </Button>
                        </div>

                        {/* Search */}
                        <div className="flex items-center space-x-2">
                            <div className="relative flex-1 max-w-sm">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Search menu items..."
                                    value={menuSearchQuery}
                                    onChange={(e) => setMenuSearchQuery(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>

                        {/* Menu Items Table */}
                        {filteredMenuItems.length > 0 ? (
                            <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Menu Item</TableHead>
                                            <TableHead>Description</TableHead>
                                            <TableHead>Price</TableHead>
                                            <TableHead>Category</TableHead>
                                            <TableHead>Stock Status</TableHead>
                                            <TableHead>Remaining</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Visibility</TableHead>
                                            <TableHead>Created</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {getFilteredMenuItems().map((item) => {
                                            const category = getCategoryById(item.category_id);
                                            const IconComponent = category ? getIconComponent(category.icon) : Utensils;
                                            const stock = getMenuItemStock(item);
                                            return (
                                                <TableRow key={item.id}>
                                                    <TableCell>
                                                        <div className="font-medium">{item.name}</div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="text-sm text-muted-foreground max-w-xs truncate">
                                                            {item.description}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="font-medium">{formatPrice(item.price)}</div>
                                                    </TableCell>
                                                    <TableCell>
                                                        {category && (
                                                            <Badge className={category.color}>
                                                                <IconComponent className="h-3 w-3 mr-1" />
                                                                {category.name}
                                                            </Badge>
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        <StockStatusBadge stock={stock} />
                                                    </TableCell>
                                                    <TableCell>
                                                        {stock ? (
                                                            <div className="text-sm font-medium">
                                                                {formatStockDisplay(stock.remaining_count, stock.daily_quota)}
                                                            </div>
                                                        ) : (
                                                            <span className="text-sm text-muted-foreground">-</span>
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.is_best_seller && (
                                                            <Badge variant="secondary">
                                                                <Star className="h-3 w-3 mr-1" />
                                                                Best Seller
                                                            </Badge>
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex items-center space-x-2">
                                                            <MenuVisibilityBadge availabilityType={item.availability_type} />
                                                            <Switch
                                                                checked={item.is_visible}
                                                                onCheckedChange={() => toggleMenuItemVisibility(item)}
                                                                className="ml-2"
                                                            />
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>{item.created_at}</TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex items-center justify-end space-x-2">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => handleViewMenuItem(item)}
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => handleScheduleMenuItem(item)}
                                                                title="Schedule availability"
                                                            >
                                                                <Calendar className="h-4 w-4" />
                                                            </Button>
                                                            <StockQuickActions
                                                                menuItem={item}
                                                                stock={stock}
                                                                onSetQuota={handleSetStockQuota}
                                                                onResetStock={handleResetStock}
                                                                onViewHistory={handleViewStockHistory}
                                                            />
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => handleEditMenuItem(item)}
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => handleDeleteMenuItem(item)}
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })}
                                    </TableBody>
                                </Table>
                            </div>
                        ) : (
                            <EmptyMenuState />
                        )}
                    </TabsContent>

                    {/* Stock Management Tab */}
                    <TabsContent value="stock" className="space-y-6">
                        {/* Stock Header */}
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">Stock Management</h2>
                                <p className="text-muted-foreground">
                                    Monitor and manage inventory quotas for menu items
                                </p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Select value={stockFilter} onValueChange={(value: any) => setStockFilter(value)}>
                                    <SelectTrigger className="w-40">
                                        <SelectValue placeholder="Filter by status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Items</SelectItem>
                                        <SelectItem value="available">Available</SelectItem>
                                        <SelectItem value="low">Low Stock</SelectItem>
                                        <SelectItem value="sold-out">Sold Out</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Stock Overview Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <StockOverviewCard
                                stocks={menuStocks}
                                onViewDetails={() => setStockFilter('all')}
                                onSetQuotas={() => {/* Could open bulk quota dialog */}}
                            />
                            
                            {/* Additional stock cards can be added here */}
                            <Card>
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                                        <Package className="h-4 w-4" />
                                        Quick Actions
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        className="w-full justify-start"
                                        onClick={() => {/* Bulk reset */}}
                                    >
                                        <RotateCcw className="h-4 w-4 mr-2" />
                                        Reset All Stock
                                    </Button>
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        className="w-full justify-start"
                                        onClick={() => {/* Export stock report */}}
                                    >
                                        <BarChart3 className="h-4 w-4 mr-2" />
                                        Export Report
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Stock Table */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Package className="h-5 w-5" />
                                    Stock Status Overview
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Menu Item</TableHead>
                                                <TableHead>Category</TableHead>
                                                <TableHead>Stock Status</TableHead>
                                                <TableHead>Remaining</TableHead>
                                                <TableHead>Sold Today</TableHead>
                                                <TableHead>Daily Quota</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {getFilteredMenuItems().map((item) => {
                                                const category = getCategoryById(item.category_id);
                                                const stock = getMenuItemStock(item);
                                                return (
                                                    <TableRow key={item.id}>
                                                        <TableCell>
                                                            <div className="font-medium">{item.name}</div>
                                                        </TableCell>
                                                        <TableCell>
                                                            {category && (
                                                                <Badge className={category.color}>
                                                                    {category.name}
                                                                </Badge>
                                                            )}
                                                        </TableCell>
                                                        <TableCell>
                                                            <StockStatusBadge stock={stock} />
                                                        </TableCell>
                                                        <TableCell>
                                                            {stock ? (
                                                                <div className="text-sm font-medium">
                                                                    {formatStockDisplay(stock.remaining_count, stock.daily_quota)}
                                                                </div>
                                                            ) : (
                                                                <span className="text-sm text-muted-foreground">No quota set</span>
                                                            )}
                                                        </TableCell>
                                                        <TableCell>
                                                            {stock ? (
                                                                <div className="text-sm font-medium">{stock.sold_count}</div>
                                                            ) : (
                                                                <span className="text-sm text-muted-foreground">-</span>
                                                            )}
                                                        </TableCell>
                                                        <TableCell>
                                                            {stock ? (
                                                                <div className="text-sm font-medium">{stock.daily_quota}</div>
                                                            ) : (
                                                                <span className="text-sm text-muted-foreground">-</span>
                                                            )}
                                                        </TableCell>
                                                        <TableCell className="text-right">
                                                            <StockQuickActions
                                                                menuItem={item}
                                                                stock={stock}
                                                                onSetQuota={handleSetStockQuota}
                                                                onResetStock={handleResetStock}
                                                                onViewHistory={handleViewStockHistory}
                                                            />
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Daily Menu Tab */}
                    <TabsContent value="daily" className="space-y-6">
                        {/* Daily Menu Header */}
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">Daily Menu</h2>
                                <p className="text-muted-foreground">
                                    View and manage menu items for specific dates
                                </p>
                            </div>
                        </div>

                        {/* Date Picker */}
                        <div className="flex items-center space-x-4">
                            <DailyMenuCalendar
                                selectedDate={selectedDate}
                                onDateChange={setSelectedDate}
                                className="max-w-sm"
                            />
                            <div className="flex-1">
                                <Card>
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="font-semibold">
                                                    Menu for {new Date(selectedDate).toLocaleDateString('id-ID', {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </h3>
                                                <p className="text-sm text-muted-foreground">
                                                    {getMenuItemsForDate(selectedDate).length} items available
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>

                        {/* Daily Menu Items */}
                        {(() => {
                            const dailyMenuItems = getMenuItemsForDate(selectedDate);
                            const groupedByCategory = dailyMenuItems.reduce((acc, item) => {
                                const category = getCategoryById(item.category_id);
                                const categoryName = category ? category.name : 'Uncategorized';
                                if (!acc[categoryName]) {
                                    acc[categoryName] = [];
                                }
                                acc[categoryName].push(item);
                                return acc;
                            }, {} as Record<string, MenuItem[]>);

                            if (dailyMenuItems.length === 0) {
                                return (
                                    <div className="flex flex-col items-center justify-center py-12">
                                        <Utensils className="h-12 w-12 text-muted-foreground mb-4" />
                                        <h3 className="text-lg font-semibold mb-2">No menu items for this date</h3>
                                        <p className="text-muted-foreground text-center mb-4">
                                            No menu items are scheduled to be available on {new Date(selectedDate).toLocaleDateString('id-ID')}
                                        </p>
                                        <Button onClick={() => {
                                            // Switch to menu tab to add items
                                            const menuTab = document.querySelector('[data-state="inactive"][value="menu"]') as HTMLElement;
                                            if (menuTab) menuTab.click();
                                        }}>
                                            <Plus className="h-4 w-4 mr-2" />
                                            Add Menu Items
                                        </Button>
                                    </div>
                                );
                            }

                            return (
                                <div className="space-y-6">
                                    {Object.entries(groupedByCategory).map(([categoryName, items]) => {
                                        const category = categories.find(cat => cat.name === categoryName);
                                        const IconComponent = category ? getIconComponent(category.icon) : Utensils;
                                        
                                        return (
                                            <Card key={categoryName}>
                                                <CardHeader className="pb-3">
                                                    <CardTitle className="text-base flex items-center">
                                                        <IconComponent className="h-4 w-4 mr-2 text-muted-foreground" />
                                                        {categoryName}
                                                        <Badge variant="outline" className="ml-2">
                                                            {(items as any[]).length} items
                                                        </Badge>
                                                    </CardTitle>
                                                </CardHeader>
                                                <CardContent>
                                                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                                                        {(items as any[]).map((item: any) => (
                                                            <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                                                                <div className="flex-1">
                                                                    <div className="font-medium">{item.name}</div>
                                                                    <div className="text-sm text-muted-foreground">{item.description}</div>
                                                                    <div className="text-sm font-semibold text-primary">{formatPrice(item.price)}</div>
                                                                </div>
                                                                <div className="flex items-center space-x-2 ml-3">
                                                                    {item.is_best_seller && (
                                                                        <Badge variant="secondary" className="text-xs">
                                                                            <Star className="h-3 w-3 mr-1" />
                                                                            Best Seller
                                                                        </Badge>
                                                                    )}
                                                                    <MenuVisibilityBadge availabilityType={item.availability_type} />
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        );
                                    })}
                                </div>
                            );
                        })()}
                    </TabsContent>

                    {/* Menu Categories Tab */}
                    <TabsContent value="categories" className="space-y-6">
                        {/* Categories Header */}
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">Menu Categories</h2>
                                <p className="text-muted-foreground">
                                    Organize your menu with categories
                                </p>
                            </div>
                            <Button onClick={handleAddCategory}>
                                <Plus className="h-4 w-4 mr-2" />
                                Add Category
                            </Button>
                        </div>

                        {/* Search */}
                        <div className="flex items-center space-x-2">
                            <div className="relative flex-1 max-w-sm">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Search categories..."
                                    value={categorySearchQuery}
                                    onChange={(e) => setCategorySearchQuery(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>

                        {/* Categories Grid */}
                        {filteredCategories.length > 0 ? (
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {filteredCategories.map((category) => {
                                    const IconComponent = getIconComponent(category.icon);
                                    return (
                                        <Card key={category.id}>
                                            <CardHeader className="pb-3">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center space-x-2">
                                                        <IconComponent className="h-5 w-5 text-muted-foreground" />
                                                        <CardTitle className="text-base">{category.name}</CardTitle>
                                                    </div>
                                                    <Badge className={category.color}>
                                                        {category.menu_count} items
                                                    </Badge>
                                                </div>
                                            </CardHeader>
                                            <CardContent className="pt-0">
                                                <div className="flex items-center justify-between">
                                                    <div className="text-sm text-muted-foreground">
                                                        Created {category.created_at}
                                                    </div>
                                                    <div className="flex items-center space-x-1">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleViewCategory(category)}
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleEditCategory(category)}
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleDeleteCategory(category)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </div>
                        ) : (
                            <EmptyCategoryState />
                        )}
                    </TabsContent>
                </Tabs>

                {/* Add Menu Item Dialog */}
                <Dialog open={isAddMenuDialogOpen} onOpenChange={setIsAddMenuDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Add New Menu Item</DialogTitle>
                            <DialogDescription>
                                Create a new menu item for your restaurant.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="menu-name">Menu Name *</Label>
                                <Input
                                    id="menu-name"
                                    value={menuFormData.name}
                                    onChange={(e) => setMenuFormData({...menuFormData, name: e.target.value})}
                                    placeholder="Enter menu name"
                                />
                                {menuFormErrors.name && (
                                    <p className="text-sm text-red-500">{menuFormErrors.name}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="menu-description">Description *</Label>
                                <Input
                                    id="menu-description"
                                    value={menuFormData.description}
                                    onChange={(e) => setMenuFormData({...menuFormData, description: e.target.value})}
                                    placeholder="Enter description"
                                />
                                {menuFormErrors.description && (
                                    <p className="text-sm text-red-500">{menuFormErrors.description}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="menu-price">Price *</Label>
                                <Input
                                    id="menu-price"
                                    type="number"
                                    step="0.01"
                                    value={menuFormData.price}
                                    onChange={(e) => setMenuFormData({...menuFormData, price: e.target.value})}
                                    placeholder="Enter price"
                                />
                                {menuFormErrors.price && (
                                    <p className="text-sm text-red-500">{menuFormErrors.price}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="menu-category">Category *</Label>
                                <Select value={menuFormData.category_id} onValueChange={(value) => setMenuFormData({...menuFormData, category_id: value})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((category) => {
                                            const IconComponent = getIconComponent(category.icon);
                                            return (
                                                <SelectItem key={category.id} value={category.id.toString()}>
                                                    <div className="flex items-center space-x-2">
                                                        <IconComponent className="h-4 w-4" />
                                                        <span>{category.name}</span>
                                                    </div>
                                                </SelectItem>
                                            );
                                        })}
                                    </SelectContent>
                                </Select>
                                {menuFormErrors.category_id && (
                                    <p className="text-sm text-red-500">{menuFormErrors.category_id}</p>
                                )}
                            </div>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="best-seller"
                                    checked={menuFormData.is_best_seller}
                                    onChange={(e) => setMenuFormData({...menuFormData, is_best_seller: e.target.checked})}
                                />
                                <Label htmlFor="best-seller">Best Seller</Label>
                            </div>
                            
                            {/* Menu Availability Selector */}
                            <MenuAvailabilitySelector
                                value={menuFormData.availability_type}
                                isVisible={menuFormData.is_visible}
                                onChange={(type, visible) => setMenuFormData({
                                    ...menuFormData, 
                                    availability_type: type as any, 
                                    is_visible: visible
                                })}
                            />
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddMenuDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleSaveMenuItem}>
                                Save Menu Item
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Edit Menu Item Dialog */}
                <Dialog open={isEditMenuDialogOpen} onOpenChange={setIsEditMenuDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Edit Menu Item</DialogTitle>
                            <DialogDescription>
                                Update menu item information.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="edit-menu-name">Menu Name *</Label>
                                <Input
                                    id="edit-menu-name"
                                    value={menuFormData.name}
                                    onChange={(e) => setMenuFormData({...menuFormData, name: e.target.value})}
                                    placeholder="Enter menu name"
                                />
                                {menuFormErrors.name && (
                                    <p className="text-sm text-red-500">{menuFormErrors.name}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-menu-description">Description *</Label>
                                <Input
                                    id="edit-menu-description"
                                    value={menuFormData.description}
                                    onChange={(e) => setMenuFormData({...menuFormData, description: e.target.value})}
                                    placeholder="Enter description"
                                />
                                {menuFormErrors.description && (
                                    <p className="text-sm text-red-500">{menuFormErrors.description}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-menu-price">Price *</Label>
                                <Input
                                    id="edit-menu-price"
                                    type="number"
                                    step="0.01"
                                    value={menuFormData.price}
                                    onChange={(e) => setMenuFormData({...menuFormData, price: e.target.value})}
                                    placeholder="Enter price"
                                />
                                {menuFormErrors.price && (
                                    <p className="text-sm text-red-500">{menuFormErrors.price}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-menu-category">Category *</Label>
                                <Select value={menuFormData.category_id} onValueChange={(value) => setMenuFormData({...menuFormData, category_id: value})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((category) => {
                                            const IconComponent = getIconComponent(category.icon);
                                            return (
                                                <SelectItem key={category.id} value={category.id.toString()}>
                                                    <div className="flex items-center space-x-2">
                                                        <IconComponent className="h-4 w-4" />
                                                        <span>{category.name}</span>
                                                    </div>
                                                </SelectItem>
                                            );
                                        })}
                                    </SelectContent>
                                </Select>
                                {menuFormErrors.category_id && (
                                    <p className="text-sm text-red-500">{menuFormErrors.category_id}</p>
                                )}
                            </div>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="edit-best-seller"
                                    checked={menuFormData.is_best_seller}
                                    onChange={(e) => setMenuFormData({...menuFormData, is_best_seller: e.target.checked})}
                                />
                                <Label htmlFor="edit-best-seller">Best Seller</Label>
                            </div>
                            
                            {/* Menu Availability Selector */}
                            <MenuAvailabilitySelector
                                value={menuFormData.availability_type}
                                isVisible={menuFormData.is_visible}
                                onChange={(type, visible) => setMenuFormData({
                                    ...menuFormData, 
                                    availability_type: type as any, 
                                    is_visible: visible
                                })}
                            />
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsEditMenuDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleSaveMenuItem}>
                                Update Menu Item
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Delete Menu Item Dialog */}
                <Dialog open={isDeleteMenuDialogOpen} onOpenChange={setIsDeleteMenuDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Delete Menu Item</DialogTitle>
                            <DialogDescription>
                                Are you sure you want to delete <strong>{selectedMenuItem?.name}</strong>? This action cannot be undone.
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsDeleteMenuDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button variant="destructive" onClick={confirmDeleteMenuItem}>
                                Delete Menu Item
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Menu Item Detail Sheet */}
                <Sheet open={isMenuDetailSheetOpen} onOpenChange={setIsMenuDetailSheetOpen}>
                    <SheetContent className="w-[400px] sm:w-[540px]">
                        <SheetHeader className="pb-4">
                            <SheetTitle>Menu Item Details</SheetTitle>
                            <SheetDescription>
                                View and manage menu item information.
                            </SheetDescription>
                        </SheetHeader>
                        {selectedMenuItem && (
                            <div className="space-y-3">
                                {/* Menu Item Section */}
                                <Card>
                                    <CardContent className="p-4">
                                        <div className="space-y-3">
                                            <div>
                                                <h3 className="text-lg font-semibold">{selectedMenuItem.name}</h3>
                                                <p className="text-sm text-muted-foreground">{selectedMenuItem.description}</p>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-2">
                                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                                    <span className="text-lg font-semibold">{formatPrice(selectedMenuItem.price)}</span>
                                                </div>
                                                {selectedMenuItem.is_best_seller && (
                                                    <Badge variant="secondary">
                                                        <Star className="h-3 w-3 mr-1" />
                                                        Best Seller
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                                
                                {/* Category Information */}
                                <Card>
                                    <CardContent className="p-4 space-y-3">
                                        <div className="flex items-center space-x-3">
                                            <Tag className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <div className="flex items-center space-x-2">
                                                {(() => {
                                                    const category = getCategoryById(selectedMenuItem.category_id);
                                                    if (category) {
                                                        const IconComponent = getIconComponent(category.icon);
                                                        return (
                                                            <>
                                                                <IconComponent className="h-4 w-4" />
                                                                <Badge className={category.color}>{category.name}</Badge>
                                                            </>
                                                        );
                                                    }
                                                    return <span className="text-sm">No category</span>;
                                                })()}
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <span className="text-sm">Created {selectedMenuItem.created_at}</span>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Actions */}
                                <div className="flex space-x-2 pt-1">
                                    <Button 
                                        onClick={() => {
                                            setIsMenuDetailSheetOpen(false);
                                            handleEditMenuItem(selectedMenuItem);
                                        }}
                                        className="flex-1"
                                    >
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit Item
                                    </Button>
                                    <Button 
                                        variant="destructive"
                                        onClick={() => {
                                            setIsMenuDetailSheetOpen(false);
                                            handleDeleteMenuItem(selectedMenuItem);
                                        }}
                                        className="flex-1"
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Delete Item
                                    </Button>
                                </div>
                            </div>
                        )}
                    </SheetContent>
                </Sheet>

                {/* Add Category Dialog */}
                <Dialog open={isAddCategoryDialogOpen} onOpenChange={setIsAddCategoryDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Add New Category</DialogTitle>
                            <DialogDescription>
                                Create a new category for organizing your menu.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="category-name">Category Name *</Label>
                                <Input
                                    id="category-name"
                                    value={categoryFormData.name}
                                    onChange={(e) => setCategoryFormData({...categoryFormData, name: e.target.value})}
                                    placeholder="Enter category name"
                                />
                                {categoryFormErrors.name && (
                                    <p className="text-sm text-red-500">{categoryFormErrors.name}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category-icon">Icon *</Label>
                                <Select value={categoryFormData.icon} onValueChange={(value) => setCategoryFormData({...categoryFormData, icon: value})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select icon" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ChefHat">Chef Hat</SelectItem>
                                        <SelectItem value="Apple">Apple</SelectItem>
                                        <SelectItem value="Pizza">Pizza</SelectItem>
                                        <SelectItem value="IceCream">Ice Cream</SelectItem>
                                        <SelectItem value="Coffee">Coffee</SelectItem>
                                        <SelectItem value="Wine">Wine</SelectItem>
                                        <SelectItem value="Utensils">Utensils</SelectItem>
                                        <SelectItem value="Tag">Tag</SelectItem>
                                    </SelectContent>
                                </Select>
                                {categoryFormErrors.icon && (
                                    <p className="text-sm text-red-500">{categoryFormErrors.icon}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category-color">Color *</Label>
                                <Select value={categoryFormData.color} onValueChange={(value) => setCategoryFormData({...categoryFormData, color: value})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select color" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">Blue</SelectItem>
                                        <SelectItem value="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">Green</SelectItem>
                                        <SelectItem value="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300">Red</SelectItem>
                                        <SelectItem value="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300">Yellow</SelectItem>
                                        <SelectItem value="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300">Purple</SelectItem>
                                        <SelectItem value="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300">Orange</SelectItem>
                                    </SelectContent>
                                </Select>
                                {categoryFormErrors.color && (
                                    <p className="text-sm text-red-500">{categoryFormErrors.color}</p>
                                )}
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddCategoryDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleSaveCategory}>
                                Save Category
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Edit Category Dialog */}
                <Dialog open={isEditCategoryDialogOpen} onOpenChange={setIsEditCategoryDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Edit Category</DialogTitle>
                            <DialogDescription>
                                Update category information.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="edit-category-name">Category Name *</Label>
                                <Input
                                    id="edit-category-name"
                                    value={categoryFormData.name}
                                    onChange={(e) => setCategoryFormData({...categoryFormData, name: e.target.value})}
                                    placeholder="Enter category name"
                                />
                                {categoryFormErrors.name && (
                                    <p className="text-sm text-red-500">{categoryFormErrors.name}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-category-icon">Icon *</Label>
                                <Select value={categoryFormData.icon} onValueChange={(value) => setCategoryFormData({...categoryFormData, icon: value})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select icon" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ChefHat">Chef Hat</SelectItem>
                                        <SelectItem value="Apple">Apple</SelectItem>
                                        <SelectItem value="Pizza">Pizza</SelectItem>
                                        <SelectItem value="IceCream">Ice Cream</SelectItem>
                                        <SelectItem value="Coffee">Coffee</SelectItem>
                                        <SelectItem value="Wine">Wine</SelectItem>
                                        <SelectItem value="Utensils">Utensils</SelectItem>
                                        <SelectItem value="Tag">Tag</SelectItem>
                                    </SelectContent>
                                </Select>
                                {categoryFormErrors.icon && (
                                    <p className="text-sm text-red-500">{categoryFormErrors.icon}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-category-color">Color *</Label>
                                <Select value={categoryFormData.color} onValueChange={(value) => setCategoryFormData({...categoryFormData, color: value})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select color" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">Blue</SelectItem>
                                        <SelectItem value="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">Green</SelectItem>
                                        <SelectItem value="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300">Red</SelectItem>
                                        <SelectItem value="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300">Yellow</SelectItem>
                                        <SelectItem value="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300">Purple</SelectItem>
                                        <SelectItem value="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300">Orange</SelectItem>
                                    </SelectContent>
                                </Select>
                                {categoryFormErrors.color && (
                                    <p className="text-sm text-red-500">{categoryFormErrors.color}</p>
                                )}
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsEditCategoryDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleSaveCategory}>
                                Update Category
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Delete Category Dialog */}
                <Dialog open={isDeleteCategoryDialogOpen} onOpenChange={setIsDeleteCategoryDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Delete Category</DialogTitle>
                            <DialogDescription>
                                Are you sure you want to delete <strong>{selectedCategory?.name}</strong>? This action cannot be undone.
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsDeleteCategoryDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button variant="destructive" onClick={confirmDeleteCategory}>
                                Delete Category
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* Category Detail Sheet */}
                <Sheet open={isCategoryDetailSheetOpen} onOpenChange={setIsCategoryDetailSheetOpen}>
                    <SheetContent className="w-[400px] sm:w-[540px]">
                        <SheetHeader className="pb-4">
                            <SheetTitle>Category Details</SheetTitle>
                            <SheetDescription>
                                View and manage category information.
                            </SheetDescription>
                        </SheetHeader>
                        {selectedCategory && (
                            <div className="space-y-3">
                                {/* Category Section */}
                                <Card>
                                    <CardContent className="p-4">
                                        <div className="flex items-center space-x-3">
                                            {(() => {
                                                const IconComponent = getIconComponent(selectedCategory.icon);
                                                return <IconComponent className="h-8 w-8 text-muted-foreground" />;
                                            })()}
                                            <div className="flex flex-col space-y-1">
                                                <h3 className="text-lg font-semibold">{selectedCategory.name}</h3>
                                                <Badge className={selectedCategory.color}>
                                                    {selectedCategory.menu_count} menu items
                                                </Badge>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                                
                                {/* Information */}
                                <Card>
                                    <CardContent className="p-4 space-y-3">
                                        <div className="flex items-center space-x-3">
                                            <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <span className="text-sm">Created {selectedCategory.created_at}</span>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Associated Menu Items */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-base">Menu Items</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {(() => {
                                            const categoryMenuItems = menuItems.filter(item => item.category_id === selectedCategory.id);
                                            if (categoryMenuItems.length > 0) {
                                                return (
                                                    <div className="space-y-2">
                                                        {categoryMenuItems.map((item) => (
                                                            <div key={item.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                                                                <div>
                                                                    <div className="font-medium">{item.name}</div>
                                                                    <div className="text-sm text-muted-foreground">{formatPrice(item.price)}</div>
                                                                </div>
                                                                {item.is_best_seller && (
                                                                    <Badge variant="secondary" className="text-xs">
                                                                        <Star className="h-3 w-3 mr-1" />
                                                                        Best Seller
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                );
                                            } else {
                                                return (
                                                    <div className="text-center py-4 text-muted-foreground">
                                                        No menu items in this category
                                                    </div>
                                                );
                                            }
                                        })()}
                                    </CardContent>
                                </Card>

                                {/* Actions */}
                                <div className="flex space-x-2 pt-1">
                                    <Button 
                                        onClick={() => {
                                            setIsCategoryDetailSheetOpen(false);
                                            handleEditCategory(selectedCategory);
                                        }}
                                        className="flex-1"
                                    >
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit Category
                                    </Button>
                                    <Button 
                                        variant="destructive"
                                        onClick={() => {
                                            setIsCategoryDetailSheetOpen(false);
                                            handleDeleteCategory(selectedCategory);
                                        }}
                                        className="flex-1"
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Delete Category
                                    </Button>
                                </div>
                            </div>
                        )}
                    </SheetContent>
                </Sheet>

                {/* Menu Schedule Dialog */}
                <MenuScheduleDialog
                    isOpen={isScheduleDialogOpen}
                    onClose={() => setIsScheduleDialogOpen(false)}
                    menuItem={selectedMenuItemForSchedule}
                    onSave={handleSaveSchedule}
                />

                {/* Stock Management Dialog */}
                <StockManagementDialog
                    isOpen={isStockDialogOpen}
                    onClose={() => setIsStockDialogOpen(false)}
                    menuItem={selectedMenuForStock}
                    onSave={handleSaveStock}
                    existingStock={selectedMenuForStock ? getMenuItemStock(selectedMenuForStock) : undefined}
                />
            </div>
        </AppLayout>
    );
}
