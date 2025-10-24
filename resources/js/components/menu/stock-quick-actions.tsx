import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
    MoreHorizontal, 
    Package, 
    RotateCcw, 
    BarChart3,
    Settings
} from 'lucide-react';
import { type MenuItem, type MenuStock } from '@/types';

interface StockQuickActionsProps {
    menuItem: MenuItem;
    stock?: MenuStock;
    onSetQuota: (menuItem: MenuItem) => void;
    onResetStock: (menuItem: MenuItem) => void;
    onViewHistory?: (menuItem: MenuItem) => void;
}

export function StockQuickActions({
    menuItem,
    stock,
    onSetQuota,
    onResetStock,
    onViewHistory
}: StockQuickActionsProps) {
    const [isLoading, setIsLoading] = useState(false);

    const handleResetStock = async () => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            onResetStock(menuItem);
            setIsLoading(false);
        }, 500);
    };

    const hasStock = !!stock;
    const isSoldOut = stock?.is_sold_out || false;
    const hasRemainingStock = stock && stock.remaining_count > 0;

    return (
        <div className="flex items-center gap-1">
            {/* Set/Edit Quota Button */}
            <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onSetQuota(menuItem)}
                className="h-8 w-8 p-0"
                title={hasStock ? 'Edit Kuota' : 'Set Kuota'}
            >
                <Settings className="h-4 w-4" />
            </Button>

            {/* Reset Stock Button - only show if stock exists */}
            {hasStock && (
                <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={handleResetStock}
                    disabled={isLoading}
                    className="h-8 w-8 p-0"
                    title={isLoading ? 'Mereset...' : 'Reset Stok'}
                >
                    <RotateCcw className="h-4 w-4" />
                </Button>
            )}

            {/* Stock History Button - placeholder for future */}
            {onViewHistory && (
                <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onViewHistory(menuItem)}
                    className="h-8 w-8 p-0"
                    title="Riwayat Stok"
                >
                    <BarChart3 className="h-4 w-4" />
                </Button>
            )}
        </div>
    );
}
