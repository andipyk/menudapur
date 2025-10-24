import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

interface MenuSearchBarProps {
    searchTerm: string;
    onSearchChange: (term: string) => void;
}

export function MenuSearchBar({ searchTerm, onSearchChange }: MenuSearchBarProps) {
    const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            onSearchChange(localSearchTerm);
        }, 300);

        return () => clearTimeout(timer);
    }, [localSearchTerm, onSearchChange]);

    const handleClear = () => {
        setLocalSearchTerm('');
        onSearchChange('');
    };

    return (
        <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
                type="text"
                placeholder="Cari menu..."
                value={localSearchTerm}
                onChange={(e) => setLocalSearchTerm(e.target.value)}
                className="pl-10 pr-10 h-12 text-base"
            />
            {localSearchTerm && (
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClear}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                >
                    <X className="w-4 h-4" />
                </Button>
            )}
        </div>
    );
}
