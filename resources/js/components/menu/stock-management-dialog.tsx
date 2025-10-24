import { useState, useEffect } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Calendar, Package, AlertCircle } from 'lucide-react';
import { type MenuItem, type MenuStock } from '@/types';
import { 
    createStockEntry, 
    getStockStatusText, 
    getStockStatusColor 
} from '@/lib/stock-utils';

interface StockManagementDialogProps {
    isOpen: boolean;
    onClose: () => void;
    menuItem: MenuItem | null;
    onSave: (stock: MenuStock) => void;
    existingStock?: MenuStock;
}

export function StockManagementDialog({
    isOpen,
    onClose,
    menuItem,
    onSave,
    existingStock
}: StockManagementDialogProps) {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        dailyQuota: '',
        autoCloseEnabled: true,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    // Reset form when dialog opens/closes or menu item changes
    useEffect(() => {
        if (isOpen && menuItem) {
            if (existingStock) {
                setFormData({
                    date: existingStock.date,
                    dailyQuota: existingStock.daily_quota.toString(),
                    autoCloseEnabled: existingStock.auto_close_enabled,
                });
            } else {
                setFormData({
                    date: new Date().toISOString().split('T')[0],
                    dailyQuota: '',
                    autoCloseEnabled: true,
                });
            }
            setErrors({});
        }
    }, [isOpen, menuItem, existingStock]);

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.dailyQuota.trim()) {
            newErrors.dailyQuota = 'Kuota harian harus diisi';
        } else {
            const quota = parseInt(formData.dailyQuota);
            if (isNaN(quota) || quota <= 0) {
                newErrors.dailyQuota = 'Kuota harus berupa angka positif';
            } else if (quota > 1000) {
                newErrors.dailyQuota = 'Kuota maksimal 1000 porsi';
            }
        }

        if (!formData.date) {
            newErrors.date = 'Tanggal harus diisi';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (!validateForm() || !menuItem) return;

        setIsLoading(true);
        
        // Simulate API call
        setTimeout(() => {
            const stock = createStockEntry(
                menuItem.id,
                formData.date,
                parseInt(formData.dailyQuota),
                formData.autoCloseEnabled
            );
            
            onSave(stock);
            setIsLoading(false);
            onClose();
        }, 500);
    };

    const handleClose = () => {
        if (!isLoading) {
            onClose();
        }
    };

    if (!menuItem) return null;

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        Kelola Stok Menu
                    </DialogTitle>
                    <DialogDescription>
                        Atur kuota harian untuk <strong>{menuItem.name}</strong>
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Menu Item Info */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium">Informasi Menu</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Nama:</span>
                                <span className="font-medium">{menuItem.name}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Harga:</span>
                                <span className="font-medium">
                                    Rp {menuItem.price.toLocaleString('id-ID')}
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <Separator />

                    {/* Form Fields */}
                    <div className="space-y-4">
                        {/* Date */}
                        <div className="space-y-2">
                            <Label htmlFor="date" className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                Tanggal
                            </Label>
                            <Input
                                id="date"
                                type="date"
                                value={formData.date}
                                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                                className={errors.date ? 'border-red-500' : ''}
                            />
                            {errors.date && (
                                <p className="text-sm text-red-500 flex items-center gap-1">
                                    <AlertCircle className="h-3 w-3" />
                                    {errors.date}
                                </p>
                            )}
                        </div>

                        {/* Daily Quota */}
                        <div className="space-y-2">
                            <Label htmlFor="dailyQuota">Kuota Harian (Porsi)</Label>
                            <Input
                                id="dailyQuota"
                                type="number"
                                placeholder="Contoh: 25"
                                min="1"
                                max="1000"
                                value={formData.dailyQuota}
                                onChange={(e) => setFormData(prev => ({ ...prev, dailyQuota: e.target.value }))}
                                className={errors.dailyQuota ? 'border-red-500' : ''}
                            />
                            {errors.dailyQuota && (
                                <p className="text-sm text-red-500 flex items-center gap-1">
                                    <AlertCircle className="h-3 w-3" />
                                    {errors.dailyQuota}
                                </p>
                            )}
                        </div>

                        {/* Auto Close Toggle */}
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <Label htmlFor="autoClose">Tutup Otomatis Saat Habis</Label>
                                <p className="text-sm text-muted-foreground">
                                    Menu akan otomatis tidak bisa dipesan saat stok habis
                                </p>
                            </div>
                            <Switch
                                id="autoClose"
                                checked={formData.autoCloseEnabled}
                                onCheckedChange={(checked) => 
                                    setFormData(prev => ({ ...prev, autoCloseEnabled: checked }))
                                }
                            />
                        </div>
                    </div>

                    {/* Current Stock Display */}
                    {existingStock && (
                        <>
                            <Separator />
                            <Card>
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-sm font-medium">Stok Saat Ini</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Terjual:</span>
                                            <span className="font-medium">{existingStock.sold_count} porsi</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Tersisa:</span>
                                            <span className="font-medium">{existingStock.remaining_count} porsi</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Status:</span>
                                            <span 
                                                className={`px-2 py-1 rounded text-xs font-medium ${getStockStatusColor(
                                                    existingStock.is_sold_out ? 'sold-out' : 
                                                    existingStock.remaining_count < existingStock.daily_quota * 0.2 ? 'low' : 'available'
                                                )}`}
                                            >
                                                {getStockStatusText(existingStock)}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </>
                    )}
                </div>

                <DialogFooter>
                    <Button 
                        variant="outline" 
                        onClick={handleClose}
                        disabled={isLoading}
                    >
                        Batal
                    </Button>
                    <Button 
                        onClick={handleSave}
                        disabled={isLoading}
                        className="min-w-[100px]"
                    >
                        {isLoading ? 'Menyimpan...' : 'Simpan'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
