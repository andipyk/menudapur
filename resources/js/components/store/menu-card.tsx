import { Star, Package } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { type MenuItem } from '@/types';
import { formatPrice, getMenuImageUrl } from '@/data/mock-store-data';

interface MenuCardProps {
    menuItem: MenuItem;
    onClick: () => void;
}

export function MenuCard({ menuItem, onClick }: MenuCardProps) {
    const isSoldOut = menuItem.stock?.is_sold_out || false;
    const remainingCount = menuItem.stock?.remaining_count || 0;

    return (
        <Card 
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 ${
                isSoldOut ? 'opacity-60' : ''
            }`}
            onClick={onClick}
        >
            <CardContent className="p-0">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden rounded-t-lg">
                    <img
                        src={getMenuImageUrl(menuItem.id)}
                        alt={menuItem.name}
                        className="w-full h-full object-cover"
                    />
                    
                    {/* Best Seller Badge */}
                    {menuItem.is_best_seller && (
                        <Badge 
                            variant="default" 
                            className="absolute top-2 left-2 bg-yellow-500 hover:bg-yellow-600"
                        >
                            <Star className="w-3 h-3 mr-1" />
                            Best Seller
                        </Badge>
                    )}

                    {/* Stock Status */}
                    {isSoldOut ? (
                        <Badge 
                            variant="destructive" 
                            className="absolute top-2 right-2"
                        >
                            Habis
                        </Badge>
                    ) : remainingCount > 0 && remainingCount <= 5 ? (
                        <Badge 
                            variant="secondary" 
                            className="absolute top-2 right-2 bg-orange-500 hover:bg-orange-600"
                        >
                            <Package className="w-3 h-3 mr-1" />
                            {remainingCount} tersisa
                        </Badge>
                    ) : null}
                </div>

                {/* Content */}
                <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-2">
                        {menuItem.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {menuItem.description}
                    </p>
                    <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-green-600">
                            {formatPrice(menuItem.price)}
                        </span>
                        {isSoldOut && (
                            <span className="text-sm text-red-500 font-medium">
                                Stok Habis
                            </span>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
