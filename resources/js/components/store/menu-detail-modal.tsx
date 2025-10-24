import { useState } from 'react';
import { Plus, Minus, Star, Package, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { type MenuItem, type CartItem } from '@/types';
import { formatPrice, getMenuImageUrl } from '@/data/mock-store-data';

interface MenuDetailModalProps {
    menuItem: MenuItem | null;
    isOpen: boolean;
    onClose: () => void;
    onAddToCart: (item: CartItem) => void;
}

export function MenuDetailModal({ menuItem, isOpen, onClose, onAddToCart }: MenuDetailModalProps) {
    const [quantity, setQuantity] = useState(1);

    if (!menuItem) return null;

    const isSoldOut = menuItem.stock?.is_sold_out || false;
    const remainingCount = menuItem.stock?.remaining_count || 0;
    const maxQuantity = Math.min(remainingCount, 10); // Max 10 per order

    const handleAddToCart = () => {
        const cartItem: CartItem = {
            menuId: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            quantity,
            image: getMenuImageUrl(menuItem.id),
        };
        onAddToCart(cartItem);
        onClose();
        setQuantity(1);
    };

    const handleQuantityChange = (newQuantity: number) => {
        if (newQuantity >= 1 && newQuantity <= maxQuantity) {
            setQuantity(newQuantity);
        }
    };

    const resetQuantity = () => {
        setQuantity(1);
    };

    // Close modal and reset quantity when modal closes
    const handleClose = () => {
        onClose();
        resetQuantity();
    };

    const content = (
        <div className="space-y-6">
            {/* Image */}
            <div className="relative aspect-square overflow-hidden rounded-lg">
                <img
                    src={getMenuImageUrl(menuItem.id)}
                    alt={menuItem.name}
                    className="w-full h-full object-cover"
                />
                
                {/* Best Seller Badge */}
                {menuItem.is_best_seller && (
                    <Badge 
                        variant="default" 
                        className="absolute top-3 left-3 bg-yellow-500 hover:bg-yellow-600"
                    >
                        <Star className="w-4 h-4 mr-1" />
                        Best Seller
                    </Badge>
                )}

                {/* Stock Status */}
                {isSoldOut ? (
                    <Badge 
                        variant="destructive" 
                        className="absolute top-3 right-3"
                    >
                        Habis
                    </Badge>
                ) : remainingCount > 0 && remainingCount <= 5 ? (
                    <Badge 
                        variant="secondary" 
                        className="absolute top-3 right-3 bg-orange-500 hover:bg-orange-600"
                    >
                        <Package className="w-4 h-4 mr-1" />
                        {remainingCount} tersisa
                    </Badge>
                ) : null}
            </div>

            {/* Content */}
            <div className="space-y-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {menuItem.name}
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        {menuItem.description}
                    </p>
                </div>

                <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-green-600">
                        {formatPrice(menuItem.price)}
                    </span>
                    {isSoldOut && (
                        <span className="text-lg text-red-500 font-medium">
                            Stok Habis
                        </span>
                    )}
                </div>

                {/* Quantity Selector */}
                {!isSoldOut && (
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-gray-700">
                            Jumlah:
                        </label>
                        <div className="flex items-center space-x-3">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleQuantityChange(quantity - 1)}
                                disabled={quantity <= 1}
                                className="w-10 h-10 p-0"
                            >
                                <Minus className="w-4 h-4" />
                            </Button>
                            
                            <Input
                                type="number"
                                value={quantity}
                                onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                                min={1}
                                max={maxQuantity}
                                className="w-20 text-center"
                            />
                            
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleQuantityChange(quantity + 1)}
                                disabled={quantity >= maxQuantity}
                                className="w-10 h-10 p-0"
                            >
                                <Plus className="w-4 h-4" />
                            </Button>
                        </div>
                        {maxQuantity < 10 && (
                            <p className="text-sm text-gray-500">
                                Maksimal {maxQuantity} pcs per pesanan
                            </p>
                        )}
                    </div>
                )}

                {/* Add to Cart Button */}
                <Button
                    onClick={handleAddToCart}
                    disabled={isSoldOut}
                    size="lg"
                    className="w-full h-14 text-lg font-semibold"
                >
                    {isSoldOut ? 'Stok Habis' : `Tambah ke Keranjang - ${formatPrice(menuItem.price * quantity)}`}
                </Button>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Modal */}
            <Dialog open={isOpen} onOpenChange={handleClose}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="sr-only">Menu Detail</DialogTitle>
                    </DialogHeader>
                    {content}
                </DialogContent>
            </Dialog>

            {/* Mobile Sheet */}
            <Sheet open={isOpen} onOpenChange={handleClose}>
                <SheetContent side="bottom" className="h-[90vh] overflow-y-auto">
                    <SheetHeader>
                        <SheetTitle className="sr-only">Menu Detail</SheetTitle>
                    </SheetHeader>
                    <div className="mt-4">
                        {content}
                    </div>
                </SheetContent>
            </Sheet>
        </>
    );
}
