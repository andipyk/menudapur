import { Badge } from '@/components/ui/badge';
import { Package, AlertTriangle, XCircle, Minus } from 'lucide-react';
import { type MenuStock } from '@/types';
import { 
    getStockStatus, 
    getStockStatusText, 
    getStockStatusColor 
} from '@/lib/stock-utils';

interface StockStatusBadgeProps {
    stock?: MenuStock;
    className?: string;
    showIcon?: boolean;
}

export function StockStatusBadge({ 
    stock, 
    className = '', 
    showIcon = true 
}: StockStatusBadgeProps) {
    const status = getStockStatus(stock);
    const text = getStockStatusText(stock);
    const colorClass = getStockStatusColor(status);
    
    const getIcon = () => {
        if (!showIcon) return null;
        
        switch (status) {
            case 'available':
                return Package;
            case 'low':
                return AlertTriangle;
            case 'sold-out':
                return XCircle;
            case 'no-quota':
                return Minus;
            default:
                return Minus;
        }
    };
    
    const IconComponent = getIcon();
    
    return (
        <Badge 
            variant="outline" 
            className={`${colorClass} ${className}`}
            aria-label={`Stock status: ${text}`}
        >
            {IconComponent && <IconComponent className="h-3 w-3 mr-1" />}
            {text}
        </Badge>
    );
}
