import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
    Package, 
    AlertTriangle, 
    XCircle, 
    TrendingUp,
    ArrowRight,
    Calendar
} from 'lucide-react';
import { type MenuStock } from '@/types';
import { getStockStatus } from '@/lib/stock-utils';

interface StockOverviewCardProps {
    stocks: MenuStock[];
    onViewDetails?: () => void;
    onSetQuotas?: () => void;
    className?: string;
}

export function StockOverviewCard({
    stocks,
    onViewDetails,
    onSetQuotas,
    className = ''
}: StockOverviewCardProps) {
    const today = new Date().toISOString().split('T')[0];
    const todayStocks = stocks.filter(stock => stock.date === today);
    
    const totalWithQuota = todayStocks.length;
    const soldOutCount = todayStocks.filter(stock => stock.is_sold_out).length;
    const lowStockCount = todayStocks.filter(stock => {
        const status = getStockStatus(stock);
        return status === 'low';
    }).length;
    const availableCount = todayStocks.filter(stock => {
        const status = getStockStatus(stock);
        return status === 'available';
    }).length;

    const totalSold = todayStocks.reduce((sum, stock) => sum + stock.sold_count, 0);
    const totalQuota = todayStocks.reduce((sum, stock) => sum + stock.daily_quota, 0);
    const overallPercentage = totalQuota > 0 ? Math.round((totalSold / totalQuota) * 100) : 0;

    return (
        <Card className={className}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    Ringkasan Stok Hari Ini
                </CardTitle>
                <Badge variant="outline" className="text-xs">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date().toLocaleDateString('id-ID', { 
                        day: 'numeric', 
                        month: 'short' 
                    })}
                </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Overview Stats */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-blue-600" />
                            <span className="text-sm font-medium">Total Item</span>
                        </div>
                        <p className="text-2xl font-bold">{totalWithQuota}</p>
                        <p className="text-xs text-muted-foreground">dengan kuota</p>
                    </div>
                    
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                            <span className="text-sm font-medium">Terjual</span>
                        </div>
                        <p className="text-2xl font-bold">{totalSold}</p>
                        <p className="text-xs text-muted-foreground">porsi hari ini</p>
                    </div>
                </div>

                {/* Status Breakdown */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="text-sm">Tersedia</span>
                        </div>
                        <Badge variant="outline" className="bg-green-100 text-green-800">
                            {availableCount}
                        </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                            <span className="text-sm">Stok Menipis</span>
                        </div>
                        <Badge variant="outline" className="bg-yellow-100 text-yellow-800">
                            {lowStockCount}
                        </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            <span className="text-sm">Habis</span>
                        </div>
                        <Badge variant="outline" className="bg-red-100 text-red-800">
                            {soldOutCount}
                        </Badge>
                    </div>
                </div>

                {/* Progress Bar */}
                {totalQuota > 0 && (
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Progress Penjualan</span>
                            <span className="font-medium">{overallPercentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${overallPercentage}%` }}
                            ></div>
                        </div>
                        <p className="text-xs text-muted-foreground text-center">
                            {totalSold} dari {totalQuota} porsi terjual
                        </p>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                    {onSetQuotas && (
                        <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={onSetQuotas}
                            className="flex-1"
                        >
                            <Package className="h-4 w-4 mr-1" />
                            Set Kuota
                        </Button>
                    )}
                    {onViewDetails && (
                        <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={onViewDetails}
                            className="flex-1"
                        >
                            <ArrowRight className="h-4 w-4 mr-1" />
                            Lihat Detail
                        </Button>
                    )}
                </div>

                {/* Alerts */}
                {lowStockCount > 0 && (
                    <div className="flex items-center gap-2 p-2 bg-yellow-50 border border-yellow-200 rounded-md">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm text-yellow-800">
                            {lowStockCount} item dengan stok menipis
                        </span>
                    </div>
                )}
                
                {soldOutCount > 0 && (
                    <div className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded-md">
                        <XCircle className="h-4 w-4 text-red-600" />
                        <span className="text-sm text-red-800">
                            {soldOutCount} item sudah habis
                        </span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
