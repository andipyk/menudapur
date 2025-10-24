import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { type Business, type CartItem } from '@/types';

interface StoreHeaderProps {
    business: Business;
    cartItems: CartItem[];
    onCartClick: () => void;
}

export function StoreHeader({ business, cartItems, onCartClick }: StoreHeaderProps) {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Business Info */}
                    <div className="flex items-center space-x-3">
                        {business.logo && (
                            <img 
                                src={business.logo} 
                                alt={`${business.name} logo`}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        )}
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">{business.name}</h1>
                            <p className="text-sm text-gray-600">{business.description}</p>
                        </div>
                    </div>

                    {/* Cart Button */}
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={onCartClick}
                        className="relative min-h-[44px] px-4"
                    >
                        <ShoppingCart className="w-5 h-5 mr-2" />
                        <span className="hidden sm:inline">Keranjang</span>
                        {totalItems > 0 && (
                            <Badge 
                                variant="destructive" 
                                className="absolute -top-2 -right-2 min-w-[20px] h-5 text-xs"
                            >
                                {totalItems}
                            </Badge>
                        )}
                    </Button>
                </div>
            </div>
        </header>
    );
}
