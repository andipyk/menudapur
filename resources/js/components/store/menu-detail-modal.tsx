import { useState, useEffect, useMemo, useCallback } from 'react';
import { Plus, Minus, Star, Package, X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { type MenuItem, type CartItem } from '@/types';
import { formatPrice, getMenuImageUrl } from '@/data/mock-store-data';

// Custom hook to detect if user is on mobile device
function useMediaQuery(query: string): boolean {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        const media = window.matchMedia(query);
        if (media.matches !== matches) {
            setMatches(media.matches);
        }
        
        const listener = () => setMatches(media.matches);
        media.addEventListener('change', listener);
        return () => media.removeEventListener('change', listener);
    }, [matches, query]);

    return matches;
}

interface MenuDetailModalProps {
    menuItem: MenuItem | null;
    isOpen: boolean;
    onClose: () => void;
    onAddToCart: (item: CartItem) => void;
}

export function MenuDetailModal({ menuItem, isOpen, onClose, onAddToCart }: MenuDetailModalProps) {
    const [quantity, setQuantity] = useState(1);
    const [isImageExpanded, setIsImageExpanded] = useState(false);
    const [imageLoading, setImageLoading] = useState(true);
    const [imageError, setImageError] = useState(false);
    
    // Detect if user is on mobile device (max-width: 768px)
    const isMobile = useMediaQuery('(max-width: 768px)');

    // Reset quantity when menuItem changes
    useEffect(() => {
        setQuantity(1);
        setImageLoading(true);
        setImageError(false);
    }, [menuItem?.id]);

    // Memoized computed values
    const isSoldOut = useMemo(() => menuItem?.stock?.is_sold_out || false, [menuItem?.stock?.is_sold_out]);
    const remainingCount = useMemo(() => menuItem?.stock?.remaining_count || 0, [menuItem?.stock?.remaining_count]);
    const maxQuantity = useMemo(() => Math.min(remainingCount, 10), [remainingCount]); // Max 10 per order

    if (!menuItem) return null;

    // Memoized event handlers
    const handleAddToCart = useCallback(() => {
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
    }, [menuItem, quantity, onAddToCart, onClose]);

    const handleQuantityChange = useCallback((newQuantity: number) => {
        if (newQuantity >= 1 && newQuantity <= maxQuantity) {
            setQuantity(newQuantity);
        }
    }, [maxQuantity]);

    // Close modal and reset quantity when modal closes
    const handleClose = useCallback(() => {
        onClose();
        setQuantity(1);
    }, [onClose]);

    const handleImageLoad = useCallback(() => {
        setImageLoading(false);
        setImageError(false);
    }, []);

    const handleImageError = useCallback(() => {
        setImageLoading(false);
        setImageError(true);
    }, []);

    const handleQuantityInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const newQuantity = parseInt(e.target.value) || 1;
        handleQuantityChange(newQuantity);
    }, [handleQuantityChange]);

    const handleQuantityKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            handleQuantityChange(quantity + 1);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            handleQuantityChange(quantity - 1);
        }
    }, [quantity, handleQuantityChange]);

    const content = (
        <div className="space-y-4">
            {/* Image */}
            <div className="relative h-48 overflow-hidden rounded-lg cursor-pointer group" onClick={() => setIsImageExpanded(true)}>
                {imageLoading && !imageError && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
                        <Package className="w-12 h-12 text-gray-400" />
                    </div>
                )}
                {imageError ? (
                    <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                        <Package className="w-12 h-12 text-gray-400" />
                        <span className="sr-only">Image failed to load</span>
                    </div>
                ) : (
                    <img
                        src={getMenuImageUrl(menuItem.id)}
                        alt={menuItem.name}
                        className={`w-full h-full object-cover transition-transform group-hover:scale-105 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
                        onLoad={handleImageLoad}
                        onError={handleImageError}
                        loading="lazy"
                    />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                {/* Best Seller Badge */}
                {menuItem.is_best_seller && (
                    <Badge 
                        variant="default" 
                        className="absolute top-2 left-2 bg-yellow-500 hover:bg-yellow-600 text-xs"
                        aria-label="Best seller item"
                    >
                        <Star className="w-3 h-3 mr-1" />
                        Best Seller
                    </Badge>
                )}

                {/* Stock Status */}
                {isSoldOut ? (
                    <Badge 
                        variant="destructive" 
                        className="absolute top-2 right-2 text-xs"
                        aria-live="polite"
                    >
                        Habis
                    </Badge>
                ) : remainingCount > 0 && remainingCount <= 5 ? (
                    <Badge 
                        variant="secondary" 
                        className="absolute top-2 right-2 bg-orange-500 hover:bg-orange-600 text-xs"
                        aria-live="polite"
                    >
                        <Package className="w-3 h-3 mr-1" />
                        {remainingCount} tersisa
                    </Badge>
                ) : null}
            </div>

            {/* Content */}
            <div className="space-y-3" role="region" aria-label="Menu details">
                <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-2">
                        {menuItem.name}
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-sm">
                        {menuItem.description}
                    </p>
                </div>

                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-green-600">
                        {formatPrice(menuItem.price)}
                    </span>
                    {isSoldOut && (
                        <span className="text-sm text-red-500 font-medium" role="status" aria-live="polite">
                            Stok Habis
                        </span>
                    )}
                </div>

                {/* Quantity Selector */}
                {!isSoldOut && (
                    <div className="space-y-2">
                        <label htmlFor="quantity-input" className="text-sm font-medium text-gray-700">
                            Jumlah:
                        </label>
                        <div className="flex items-center space-x-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleQuantityChange(quantity - 1)}
                                disabled={quantity <= 1}
                                className="w-8 h-8 p-0"
                                aria-label="Decrease quantity"
                                type="button"
                            >
                                <Minus className="w-3 h-3" />
                            </Button>
                            
                            <Input
                                id="quantity-input"
                                type="number"
                                value={quantity}
                                onChange={handleQuantityInputChange}
                                onKeyDown={handleQuantityKeyDown}
                                min={1}
                                max={maxQuantity}
                                className="w-16 text-center text-sm"
                                aria-label="Quantity"
                            />
                            
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleQuantityChange(quantity + 1)}
                                disabled={quantity >= maxQuantity}
                                className="w-8 h-8 p-0"
                                aria-label="Increase quantity"
                                type="button"
                            >
                                <Plus className="w-3 h-3" />
                            </Button>
                        </div>
                        {maxQuantity < 10 && (
                            <p className="text-xs text-gray-500" aria-live="polite">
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
                    className="w-full h-10 text-base font-semibold"
                    aria-label={isSoldOut ? 'Item sold out' : 'Add to cart'}
                >
                    {isSoldOut ? 'Stok Habis' : `Tambah ke Keranjang - ${formatPrice(menuItem.price * quantity)}`}
                </Button>
            </div>
        </div>
    );

    // Conditional rendering based on device type
    return (
        <>
            {/* Desktop Modal */}
            {!isMobile && (
                <Dialog open={isOpen} onOpenChange={handleClose}>
                    <DialogContent className="max-w-md w-full max-h-[85vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle className="sr-only">Menu Detail</DialogTitle>
                        </DialogHeader>
                        {content}
                    </DialogContent>
                </Dialog>
            )}

            {/* Mobile Sheet */}
            {isMobile && (
                <Sheet open={isOpen} onOpenChange={handleClose}>
                    <SheetContent side="bottom" className="h-[85vh] max-h-[600px] overflow-y-auto">
                        <SheetHeader>
                            <SheetTitle className="sr-only">Menu Detail</SheetTitle>
                        </SheetHeader>
                        <div className="mt-4">
                            {content}
                        </div>
                    </SheetContent>
                </Sheet>
            )}

            {/* Image Expansion Modal */}
            <Dialog open={isImageExpanded} onOpenChange={setIsImageExpanded}>
                <DialogContent className="max-w-3xl w-full max-h-[85vh] overflow-hidden p-0">
                    <div className="relative">
                        <img
                            src={getMenuImageUrl(menuItem.id)}
                            alt={menuItem.name}
                            className="w-full h-auto max-h-[75vh] object-contain"
                        />
                        <DialogPrimitive.Close 
                            className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                            aria-label="Close image view"
                        >
                            <X className="w-5 h-5" />
                        </DialogPrimitive.Close>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
