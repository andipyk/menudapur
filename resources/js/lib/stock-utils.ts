import { type MenuStock, type MenuItem } from '@/types';

export type StockStatus = 'available' | 'low' | 'sold-out' | 'no-quota';

/**
 * Calculate stock status based on remaining count and quota
 */
export function getStockStatus(stock: MenuStock | undefined): StockStatus {
    if (!stock) return 'no-quota';
    
    if (stock.is_sold_out || stock.remaining_count <= 0) {
        return 'sold-out';
    }
    
    const percentage = getStockPercentage(stock);
    if (percentage < 20) {
        return 'low';
    }
    
    return 'available';
}

/**
 * Check if menu item is orderable based on stock status
 */
export function isMenuItemOrderable(menuItem: MenuItem): boolean {
    if (!menuItem.stock) return true; // No quota set, always orderable
    
    return !menuItem.stock.is_sold_out && menuItem.stock.remaining_count > 0;
}

/**
 * Format stock display string
 */
export function formatStockDisplay(remaining: number, quota: number): string {
    return `${remaining}/${quota}`;
}

/**
 * Calculate percentage of stock remaining
 */
export function getStockPercentage(stock: MenuStock): number {
    if (stock.daily_quota === 0) return 0;
    return Math.round((stock.remaining_count / stock.daily_quota) * 100);
}

/**
 * Get stock for specific menu item and date
 */
export function getStockForMenuItem(
    menuId: number, 
    date: string, 
    stocks: MenuStock[]
): MenuStock | undefined {
    return stocks.find(stock => 
        stock.menu_id === menuId && stock.date === date
    );
}

/**
 * Mock: Deduct stock after order
 */
export function deductStock(stock: MenuStock, quantity: number): MenuStock {
    const newSoldCount = stock.sold_count + quantity;
    const newRemainingCount = Math.max(0, stock.remaining_count - quantity);
    const isSoldOut = newRemainingCount === 0 && stock.auto_close_enabled;
    
    return {
        ...stock,
        sold_count: newSoldCount,
        remaining_count: newRemainingCount,
        is_sold_out: isSoldOut,
    };
}

/**
 * Create new stock entry for a menu item
 */
export function createStockEntry(
    menuId: number,
    date: string,
    dailyQuota: number,
    autoCloseEnabled: boolean = true
): MenuStock {
    return {
        menu_id: menuId,
        date,
        daily_quota: dailyQuota,
        sold_count: 0,
        remaining_count: dailyQuota,
        is_sold_out: false,
        auto_close_enabled: autoCloseEnabled,
    };
}

/**
 * Reset stock for a new day (mock daily reset)
 */
export function resetStockForNewDay(stock: MenuStock, newDate: string): MenuStock {
    return {
        ...stock,
        date: newDate,
        sold_count: 0,
        remaining_count: stock.daily_quota,
        is_sold_out: false,
    };
}

/**
 * Get stock status badge text
 */
export function getStockStatusText(stock: MenuStock | undefined): string {
    if (!stock) return 'Tanpa Batas Stok';
    
    const status = getStockStatus(stock);
    
    switch (status) {
        case 'available':
            return `${stock.remaining_count}/${stock.daily_quota} tersisa`;
        case 'low':
            return `${stock.remaining_count}/${stock.daily_quota} tersisa (Stok Menipis)`;
        case 'sold-out':
            return 'Habis - Ditutup Otomatis';
        case 'no-quota':
            return 'Tanpa Batas Stok';
        default:
            return 'Status Tidak Diketahui';
    }
}

/**
 * Get stock status badge color class
 */
export function getStockStatusColor(status: StockStatus): string {
    switch (status) {
        case 'available':
            return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
        case 'low':
            return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
        case 'sold-out':
            return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
        case 'no-quota':
            return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
        default:
            return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
    }
}
