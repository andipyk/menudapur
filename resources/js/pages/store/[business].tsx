import { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import StoreLayout from '@/layouts/store-layout';
import { StoreHeader } from '@/components/store/store-header';
import { MenuSearchBar } from '@/components/store/menu-search-bar';
import { CategoryFilter } from '@/components/store/category-filter';
import { MenuCard } from '@/components/store/menu-card';
import { MenuDetailModal } from '@/components/store/menu-detail-modal';
import { CartSidebar } from '@/components/store/cart-sidebar';
import { CartButtonMobile } from '@/components/store/cart-button-mobile';
import { CartSheetMobile } from '@/components/store/cart-sheet-mobile';
import { CheckoutModal } from '@/components/store/checkout-modal';
import { 
    getBusinessBySlug, 
    getMenusByBusiness, 
    getCategoriesByBusiness,
    getMenuById 
} from '@/data/mock-store-data';
import { type Business, type MenuItem, type Category, type CartItem, type CheckoutFormData } from '@/types';
import { formatWhatsAppMessage, generateWhatsAppUrl } from '@/lib/whatsapp';

interface StorePageProps {
    business: string;
}

export default function StorePage({ business }: StorePageProps) {
    // State management
    const [businessData, setBusinessData] = useState<Business | null>(null);
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

    // Initialize data
    useEffect(() => {
        const businessInfo = getBusinessBySlug(business);
        if (!businessInfo) {
            // Handle 404 - business not found
            return;
        }

        setBusinessData(businessInfo);
        setMenuItems(getMenusByBusiness(businessInfo.id));
        setCategories(getCategoriesByBusiness(businessInfo.id));
    }, [business]);

    // Filter menu items based on search and category
    const filteredMenuItems = menuItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategoryId === null || item.category_id === selectedCategoryId;
        return matchesSearch && matchesCategory;
    });

    // Cart functions
    const addToCart = (item: CartItem) => {
        setCartItems(prev => {
            const existingItem = prev.find(cartItem => cartItem.menuId === item.menuId);
            if (existingItem) {
                return prev.map(cartItem =>
                    cartItem.menuId === item.menuId
                        ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                        : cartItem
                );
            }
            return [...prev, item];
        });
    };

    const removeFromCart = (menuId: number) => {
        setCartItems(prev => prev.filter(item => item.menuId !== menuId));
    };

    const updateQuantity = (menuId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(menuId);
            return;
        }
        setCartItems(prev =>
            prev.map(item =>
                item.menuId === menuId ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const handleViewAll = () => {
        setSearchTerm('');
        setSelectedCategoryId(null);
        setIsCartOpen(false);
    };

    const handleMenuClick = (menuItem: MenuItem) => {
        setSelectedMenuItem(menuItem);
        setIsDetailModalOpen(true);
    };

    const handleCheckoutClick = () => {
        setIsCheckoutModalOpen(true);
    };

    const handleCheckoutSubmit = (formData: CheckoutFormData) => {
        if (!businessData) return;

        // Calculate total
        const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // Get app name and URL
        const appName = 'MenuDapur';
        const appUrl = window.location.origin;

        // Find selected bank account
        const selectedBankAccount = businessData.bank_accounts?.find(
            account => account.id === formData.selectedBankAccountId
        );

        // Format WhatsApp message
        const message = formatWhatsAppMessage(
            cartItems,
            total,
            formData.customerName,
            formData.customerPhone,
            formData.notes,
            businessData.name,
            appName,
            appUrl,
            selectedBankAccount
        );

        // Generate WhatsApp URL
        const whatsappUrl = generateWhatsAppUrl(businessData.whatsapp, message);

        // Open WhatsApp
        window.open(whatsappUrl, '_blank');

        // Clear cart
        setCartItems([]);
        setIsCheckoutModalOpen(false);
        setIsCartOpen(false);
    };

    // Handle 404
    if (!businessData) {
        return (
            <StoreLayout title="Toko Tidak Ditemukan">
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                            Toko Tidak Ditemukan
                        </h1>
                        <p className="text-gray-600">
                            Toko dengan nama "{business}" tidak ditemukan.
                        </p>
                    </div>
                </div>
            </StoreLayout>
        );
    }

    return (
        <StoreLayout title={`${businessData.name} - Menu`}>
            <Head title={`${businessData.name} - Menu`} />
            
            {/* Header */}
            <StoreHeader
                business={businessData}
                cartItems={cartItems}
                onCartClick={() => setIsCartOpen(true)}
            />

            {/* Main Content */}
            <div className="container mx-auto px-4 py-6">
                {/* Search and Filters */}
                <div className="mb-6 space-y-4">
                    <MenuSearchBar
                        searchTerm={searchTerm}
                        onSearchChange={setSearchTerm}
                    />
                    
                    <CategoryFilter
                        categories={categories}
                        selectedCategoryId={selectedCategoryId}
                        onCategorySelect={setSelectedCategoryId}
                    />
                </div>

                {/* Results Count */}
                <div className="mb-4">
                    <p className="text-sm text-gray-600">
                        Menampilkan {filteredMenuItems.length} menu
                        {searchTerm && ` untuk "${searchTerm}"`}
                        {selectedCategoryId && ` dalam kategori "${categories.find(c => c.id === selectedCategoryId)?.name}"`}
                    </p>
                </div>

                {/* Menu Grid */}
                {filteredMenuItems.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-gray-400 mb-4">
                            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 6.291A7.962 7.962 0 0012 5c-2.34 0-4.29 1.009-5.824 2.709" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                            Tidak ada menu ditemukan
                        </h3>
                        <p className="text-gray-500 mb-4">
                            {searchTerm 
                                ? `Tidak ada menu yang cocok dengan "${searchTerm}"`
                                : 'Tidak ada menu dalam kategori ini'
                            }
                        </p>
                        <button
                            onClick={handleViewAll}
                            className="text-blue-600 hover:text-blue-700 font-medium"
                        >
                            Lihat Semua Menu
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredMenuItems.map((item) => (
                            <MenuCard
                                key={item.id}
                                menuItem={item}
                                onClick={() => handleMenuClick(item)}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Desktop Cart Sidebar */}
            <CartSidebar
                cartItems={cartItems}
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                onRemoveItem={removeFromCart}
                onUpdateQuantity={updateQuantity}
                onClearCart={clearCart}
                onViewAll={handleViewAll}
                onCheckout={handleCheckoutClick}
            />

            {/* Mobile Cart Button */}
            <CartButtonMobile
                cartItems={cartItems}
                onClick={() => setIsCartOpen(true)}
            />

            {/* Mobile Cart Sheet */}
            <CartSheetMobile
                cartItems={cartItems}
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                onRemoveItem={removeFromCart}
                onUpdateQuantity={updateQuantity}
                onClearCart={clearCart}
                onViewAll={handleViewAll}
                onCheckout={handleCheckoutClick}
            />

            {/* Menu Detail Modal */}
            <MenuDetailModal
                menuItem={selectedMenuItem}
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                onAddToCart={addToCart}
            />

            {/* Checkout Modal */}
            <CheckoutModal
                isOpen={isCheckoutModalOpen}
                onClose={() => setIsCheckoutModalOpen(false)}
                onSubmit={handleCheckoutSubmit}
                bankAccounts={businessData.bank_accounts}
            />
        </StoreLayout>
    );
}
