import { Badge } from '@/components/ui/badge';
import { Calendar, Eye, EyeOff } from 'lucide-react';
import { type MenuAvailabilityType } from '@/types';

interface MenuVisibilityBadgeProps {
    availabilityType: MenuAvailabilityType;
    className?: string;
}

export function MenuVisibilityBadge({ availabilityType, className }: MenuVisibilityBadgeProps) {
    const getBadgeConfig = () => {
        switch (availabilityType) {
            case 'always':
                return {
                    variant: 'default' as const,
                    className: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
                    icon: Eye,
                    text: 'Always Available'
                };
            case 'scheduled':
                return {
                    variant: 'secondary' as const,
                    className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
                    icon: Calendar,
                    text: 'Scheduled'
                };
            case 'hidden':
                return {
                    variant: 'outline' as const,
                    className: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
                    icon: EyeOff,
                    text: 'Hidden'
                };
            default:
                return {
                    variant: 'outline' as const,
                    className: '',
                    icon: EyeOff,
                    text: 'Unknown'
                };
        }
    };

    const config = getBadgeConfig();
    const IconComponent = config.icon;

    return (
        <Badge 
            variant={config.variant} 
            className={`${config.className} ${className || ''}`}
        >
            <IconComponent className="h-3 w-3 mr-1" />
            {config.text}
        </Badge>
    );
}
