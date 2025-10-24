import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { 
    Eye, 
    EyeOff, 
    Calendar, 
    Clock,
    Info
} from 'lucide-react';
import { type MenuAvailabilityType } from '@/types';

interface MenuAvailabilitySelectorProps {
    value: MenuAvailabilityType;
    isVisible: boolean;
    onChange: (type: MenuAvailabilityType, visible: boolean) => void;
    className?: string;
}

export function MenuAvailabilitySelector({ 
    value, 
    isVisible, 
    onChange, 
    className 
}: MenuAvailabilitySelectorProps) {
    const [showInfo, setShowInfo] = useState(false);

    const handleAvailabilityChange = (newType: MenuAvailabilityType) => {
        // Auto-adjust visibility based on type
        let newVisible = isVisible;
        
        switch (newType) {
            case 'always':
                newVisible = true; // Always available should be visible
                break;
            case 'hidden':
                newVisible = false; // Hidden should not be visible
                break;
            case 'scheduled':
                // Keep current visibility for scheduled items
                break;
        }
        
        onChange(newType, newVisible);
    };

    const handleVisibilityToggle = (newVisible: boolean) => {
        // Auto-adjust type based on visibility
        let newType = value;
        
        if (newVisible && value === 'hidden') {
            newType = 'always'; // If making visible from hidden, make it always available
        } else if (!newVisible && value === 'always') {
            newType = 'hidden'; // If hiding from always, make it hidden
        }
        
        onChange(newType, newVisible);
    };

    const getTypeDescription = (type: MenuAvailabilityType) => {
        switch (type) {
            case 'always':
                return 'Menu ini akan selalu tersedia setiap hari';
            case 'scheduled':
                return 'Menu ini hanya tersedia pada tanggal yang dijadwalkan';
            case 'hidden':
                return 'Menu ini disembunyikan dan tidak akan muncul di menu';
        }
    };

    const getTypeIcon = (type: MenuAvailabilityType) => {
        switch (type) {
            case 'always':
                return <Eye className="h-4 w-4" />;
            case 'scheduled':
                return <Calendar className="h-4 w-4" />;
            case 'hidden':
                return <EyeOff className="h-4 w-4" />;
        }
    };

    const getTypeColor = (type: MenuAvailabilityType) => {
        switch (type) {
            case 'always':
                return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
            case 'scheduled':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
            case 'hidden':
                return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
        }
    };

    return (
        <div className={`space-y-4 ${className}`}>
            <div className="space-y-2">
                <Label className="text-sm font-medium">Ketersediaan Menu</Label>
                <Select value={value} onValueChange={handleAvailabilityChange}>
                    <SelectTrigger>
                        <SelectValue placeholder="Pilih jenis ketersediaan" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="always">
                            <div className="flex items-center space-x-2">
                                <Eye className="h-4 w-4" />
                                <span>Selalu Tersedia</span>
                            </div>
                        </SelectItem>
                        <SelectItem value="scheduled">
                            <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4" />
                                <span>Terjadwal</span>
                            </div>
                        </SelectItem>
                        <SelectItem value="hidden">
                            <div className="flex items-center space-x-2">
                                <EyeOff className="h-4 w-4" />
                                <span>Disembunyikan</span>
                            </div>
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Tampilkan Menu</Label>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowInfo(!showInfo)}
                        className="h-6 w-6 p-0"
                    >
                        <Info className="h-4 w-4" />
                    </Button>
                </div>
                <div className="flex items-center space-x-2">
                    <Switch
                        checked={isVisible}
                        onCheckedChange={handleVisibilityToggle}
                        disabled={value === 'scheduled'} // Disable for scheduled items
                    />
                    <Label className="text-sm">
                        {isVisible ? 'Ditampilkan' : 'Disembunyikan'}
                    </Label>
                </div>
            </div>

            {/* Info Card */}
            {showInfo && (
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm flex items-center">
                            {getTypeIcon(value)}
                            <span className="ml-2">Informasi Ketersediaan</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <div className="space-y-2">
                            <Badge className={getTypeColor(value)}>
                                {getTypeIcon(value)}
                                <span className="ml-1">
                                    {value === 'always' ? 'Selalu Tersedia' : 
                                     value === 'scheduled' ? 'Terjadwal' : 'Disembunyikan'}
                                </span>
                            </Badge>
                            <p className="text-sm text-muted-foreground">
                                {getTypeDescription(value)}
                            </p>
                            {value === 'scheduled' && (
                                <p className="text-xs text-muted-foreground">
                                    💡 Gunakan tombol kalender di tabel untuk mengatur jadwal tanggal spesifik
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Quick Actions */}
            <div className="space-y-2">
                <Label className="text-sm font-medium">Aksi Cepat</Label>
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onChange('always', true)}
                        className="text-xs"
                    >
                        <Eye className="h-3 w-3 mr-1" />
                        Selalu Tersedia
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onChange('scheduled', true)}
                        className="text-xs"
                    >
                        <Calendar className="h-3 w-3 mr-1" />
                        Jadwalkan
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onChange('hidden', false)}
                        className="text-xs"
                    >
                        <EyeOff className="h-3 w-3 mr-1" />
                        Sembunyikan
                    </Button>
                </div>
            </div>
        </div>
    );
}
