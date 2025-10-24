import { Button } from '@/components/ui/button';
import { type Category } from '@/types';

interface CategoryFilterProps {
    categories: Category[];
    selectedCategoryId: number | null;
    onCategorySelect: (categoryId: number | null) => void;
}

export function CategoryFilter({ categories, selectedCategoryId, onCategorySelect }: CategoryFilterProps) {
    return (
        <div className="flex space-x-2 overflow-x-auto pb-2">
            {/* All Items Button */}
            <Button
                variant={selectedCategoryId === null ? "default" : "outline"}
                size="sm"
                onClick={() => onCategorySelect(null)}
                className="whitespace-nowrap min-h-[44px] px-4"
            >
                Semua Menu
            </Button>

            {/* Category Buttons */}
            {categories.map((category) => {
                const Icon = category.icon;
                return (
                    <Button
                        key={category.id}
                        variant={selectedCategoryId === category.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => onCategorySelect(category.id)}
                        className="whitespace-nowrap min-h-[44px] px-4"
                    >
                        <Icon className="w-4 h-4 mr-2" />
                        {category.name}
                    </Button>
                );
            })}
        </div>
    );
}
