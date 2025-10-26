import { Trash2, ShoppingCart, RotateCcw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { type CartItem } from '@/types';
import { formatPrice } from '@/data/mock-store-data';

interface CartSidebarProps {
    cartItems: CartItem[];
    isOpen: boolean;
    onClose: () => void;
    onRemoveItem: (menuId: number) => void;
    onUpdateQuantity: (menuId: number, quantity: number) => void;
    onClearCart: () => void;
    onViewAll: () => void;
    onCheckout: () => void;
}

export function CartSidebar({ 
    cartItems, 
    isOpen, 
    onClose, 
    onRemoveItem, 
    onUpdateQuantity, 
    onClearCart,
    onViewAll,
    onCheckout
}: CartSidebarProps) {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className={`fixed right-0 top-0 h-full w-80 bg-white border-l border-gray-200 shadow-lg transform transition-transform duration-300 z-50 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
            <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <div className="flex items-center space-x-2">
                        <ShoppingCart className="w-5 h-5" />
                        <h2 className="text-lg font-semibold">Keranjang</h2>
                        {totalItems > 0 && (
                            <Badge variant="secondary">{totalItems}</Badge>
                        )}
                    </div>
                    <Button variant="ghost" size="sm" onClick={onClose}>
                        <X className="w-4 h-4" />
                    </Button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                            <ShoppingCart className="w-16 h-16 text-gray-300 mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                Keranjang Kosong
                            </h3>
                            <p className="text-gray-500 mb-4">
                                Belum ada item di keranjang Anda
                            </p>
                            <Button onClick={onViewAll} className="w-full">
                                Lihat Menu
                            </Button>
                        </div>
                    ) : (
                        <div className="p-4 space-y-4">
                            {cartItems.map((item) => (
                                <div key={item.menuId} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-12 h-12 rounded-lg object-cover"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-medium text-gray-900 truncate">
                                            {item.name}
                                        </h4>
                                        <p className="text-sm text-gray-600">
                                            {formatPrice(item.price)} × {item.quantity}
                                        </p>
                                        <p className="text-sm font-semibold text-green-600">
                                            {formatPrice(item.price * item.quantity)}
                                        </p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => onUpdateQuantity(item.menuId, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                            className="w-8 h-8 p-0"
                                        >
                                            -
                                        </Button>
                                        <span className="w-8 text-center text-sm font-medium">
                                            {item.quantity}
                                        </span>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => onUpdateQuantity(item.menuId, item.quantity + 1)}
                                            className="w-8 h-8 p-0"
                                        >
                                            +
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => onRemoveItem(item.menuId)}
                                            className="w-8 h-8 p-0 text-red-500 hover:text-red-700"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="border-t border-gray-200 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-lg font-semibold">Total:</span>
                            <span className="text-xl font-bold text-green-600">
                                {formatPrice(totalPrice)}
                            </span>
                        </div>
                        
                        <div className="flex space-x-2">
                            <Button
                                variant="outline"
                                onClick={onClearCart}
                                className="flex-1"
                            >
                                <RotateCcw className="w-4 h-4 mr-2" />
                                Kosongkan
                            </Button>
                            <Button
                                variant="outline"
                                onClick={onViewAll}
                                className="flex-1"
                            >
                                Lihat Semua
                            </Button>
                        </div>
                        
                        <Button 
                            className="w-full h-12 text-lg font-semibold"
                            onClick={onCheckout}
                        >
                            Checkout
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
