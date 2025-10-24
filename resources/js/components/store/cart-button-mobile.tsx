import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { type CartItem } from '@/types';

interface CartButtonMobileProps {
    cartItems: CartItem[];
    onClick: () => void;
}

export function CartButtonMobile({ cartItems, onClick }: CartButtonMobileProps) {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <Button
            onClick={onClick}
            className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
            size="lg"
        >
            <ShoppingCart className="w-6 h-6" />
            {totalItems > 0 && (
                <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 min-w-[20px] h-5 text-xs"
                >
                    {totalItems}
                </Badge>
            )}
        </Button>
    );
}
