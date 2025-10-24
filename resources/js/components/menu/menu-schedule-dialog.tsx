import { useState, useEffect } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
    Calendar, 
    ChevronLeft, 
    ChevronRight, 
    Clock, 
    CheckCircle,
    XCircle,
    Settings,
    Smartphone,
    Monitor
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MenuItem, type VisibilitySchedule } from '@/types';

interface MenuScheduleDialogProps {
    isOpen: boolean;
    onClose: () => void;
    menuItem: MenuItem | null;
    onSave: (menuItem: MenuItem, schedule: VisibilitySchedule[]) => void;
}

export function MenuScheduleDialog({ isOpen, onClose, menuItem, onSave }: MenuScheduleDialogProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [schedule, setSchedule] = useState<VisibilitySchedule[]>([]);
    const [selectedRange, setSelectedRange] = useState<{ start: Date | null; end: Date | null }>({
        start: null,
        end: null
    });
    const [isMobile, setIsMobile] = useState(false);
    
    // Detect mobile screen size
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);
    
    useEffect(() => {
        if (menuItem && menuItem.visibility_schedule) {
            setSchedule([...menuItem.visibility_schedule]);
        } else {
            setSchedule([]);
        }
        setCurrentMonth(new Date());
        setSelectedRange({ start: null, end: null });
    }, [menuItem]);
    
    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();
        
        const days = [];
        
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day));
        }
        
        return days;
    };
    
    const navigateMonth = (direction: 'prev' | 'next') => {
        setCurrentMonth(prev => {
            const newMonth = new Date(prev);
            if (direction === 'prev') {
                newMonth.setMonth(prev.getMonth() - 1);
            } else {
                newMonth.setMonth(prev.getMonth() + 1);
            }
            return newMonth;
        });
    };
    
    const formatDate = (date: Date) => {
        return date.toISOString().split('T')[0];
    };
    
    const isDateScheduled = (date: Date) => {
        const dateStr = formatDate(date);
        return schedule.some(s => s.date === dateStr);
    };
    
    const isDateVisible = (date: Date) => {
        const dateStr = formatDate(date);
        const scheduleItem = schedule.find(s => s.date === dateStr);
        return scheduleItem ? scheduleItem.is_visible : false;
    };
    
    const toggleDateVisibility = (date: Date) => {
        const dateStr = formatDate(date);
        const existingIndex = schedule.findIndex(s => s.date === dateStr);
        
        if (existingIndex >= 0) {
            // Toggle existing schedule
            const newSchedule = [...schedule];
            newSchedule[existingIndex] = {
                ...newSchedule[existingIndex],
                is_visible: !newSchedule[existingIndex].is_visible
            };
            setSchedule(newSchedule);
        } else {
            // Add new schedule entry
            setSchedule([...schedule, { date: dateStr, is_visible: true }]);
        }
    };
    
    const applyPreset = (preset: 'weekdays' | 'weekends' | 'all' | 'none') => {
        const today = new Date();
        const newSchedule: VisibilitySchedule[] = [];
        
        // Generate schedule for next 30 days
        for (let i = 0; i < 30; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            const dayOfWeek = date.getDay();
            const dateStr = formatDate(date);
            
            let shouldBeVisible = false;
            
            switch (preset) {
                case 'weekdays':
                    shouldBeVisible = dayOfWeek >= 1 && dayOfWeek <= 5; // Monday to Friday
                    break;
                case 'weekends':
                    shouldBeVisible = dayOfWeek === 0 || dayOfWeek === 6; // Sunday and Saturday
                    break;
                case 'all':
                    shouldBeVisible = true;
                    break;
                case 'none':
                    shouldBeVisible = false;
                    break;
            }
            
            newSchedule.push({ date: dateStr, is_visible: shouldBeVisible });
        }
        
        setSchedule(newSchedule);
    };
    
    const handleSave = () => {
        if (menuItem) {
            const updatedMenuItem: MenuItem = {
                ...menuItem,
                availability_type: schedule.length > 0 ? 'scheduled' : 'always',
                visibility_schedule: schedule
            };
            onSave(updatedMenuItem, schedule);
            onClose();
        }
    };
    
    const days = getDaysInMonth(currentMonth);
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    const visibleDaysCount = schedule.filter(s => s.is_visible).length;
    const totalScheduledDays = schedule.length;
    
    // Shared content component
    const ScheduleContent = () => (
        <div className="space-y-3 md:space-y-4">
                    {/* Compact Summary & Presets */}
                    <Card>
                        <CardContent className="p-3 md:p-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                {/* Summary Section */}
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <Settings className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
                                        <span className="text-xs md:text-sm font-medium">Ringkasan</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        <div className="text-center">
                                            <div className="text-lg md:text-xl font-bold text-muted-foreground">{totalScheduledDays}</div>
                                            <div className="text-xs text-muted-foreground">Total</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-lg md:text-xl font-bold text-green-600">{visibleDaysCount}</div>
                                            <div className="text-xs text-muted-foreground">Tersedia</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-lg md:text-xl font-bold text-red-600">{totalScheduledDays - visibleDaysCount}</div>
                                            <div className="text-xs text-muted-foreground">Disembunyikan</div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Presets Section */}
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <Calendar className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
                                        <span className="text-xs md:text-sm font-medium">Preset Cepat</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-1">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => applyPreset('weekdays')}
                                            className="text-xs h-7"
                                        >
                                            Hari Kerja
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => applyPreset('weekends')}
                                            className="text-xs h-7"
                                        >
                                            Weekend
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => applyPreset('all')}
                                            className="text-xs h-7"
                                        >
                                            Semua Hari
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => applyPreset('none')}
                                            className="text-xs h-7"
                                        >
                                            Tidak Ada
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    
                    {/* Compact Calendar */}
                    <Card>
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm md:text-base">
                                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                                </CardTitle>
                                <div className="flex items-center space-x-1">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => navigateMonth('prev')}
                                        className="h-6 w-6 md:h-7 md:w-7 p-0"
                                    >
                                        <ChevronLeft className="h-3 w-3 md:h-4 md:w-4" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => navigateMonth('next')}
                                        className="h-6 w-6 md:h-7 md:w-7 p-0"
                                    >
                                        <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                            {/* Day names header */}
                            <div className="grid grid-cols-7 gap-0.5 mb-2">
                                {dayNames.map(day => (
                                    <div key={day} className="text-center text-xs font-medium text-muted-foreground py-1">
                                        {day}
                                    </div>
                                ))}
                            </div>
                            
                            {/* Calendar grid */}
                            <div className="grid grid-cols-7 gap-0.5">
                                {days.map((date, index) => {
                                    if (!date) {
                                        return <div key={index} className="h-6 md:h-7" />;
                                    }
                                    
                                    const isScheduled = isDateScheduled(date);
                                    const isVisible = isDateVisible(date);
                                    
                                    return (
                                        <Button
                                            key={date.toISOString()}
                                            variant="ghost"
                                            size="sm"
                                            className={cn(
                                                'h-6 w-6 md:h-7 md:w-7 p-0 text-xs font-normal relative',
                                                isScheduled && isVisible && 'bg-green-100 text-green-800 hover:bg-green-200',
                                                isScheduled && !isVisible && 'bg-red-100 text-red-800 hover:bg-red-200',
                                                !isScheduled && 'hover:bg-accent'
                                            )}
                                            onClick={() => toggleDateVisibility(date)}
                                        >
                                            {date.getDate()}
                                            {isScheduled && (
                                                <div className="absolute -top-0.5 -right-0.5">
                                                    {isVisible ? (
                                                        <CheckCircle className="h-2 w-2 text-green-600" />
                                                    ) : (
                                                        <XCircle className="h-2 w-2 text-red-600" />
                                                    )}
                                                </div>
                                            )}
                                        </Button>
                                    );
                                })}
                            </div>
                            
                            {/* Compact Legend */}
                            <div className="flex items-center justify-center space-x-3 mt-2 text-xs text-muted-foreground">
                                <div className="flex items-center space-x-1">
                                    <div className="w-2 h-2 bg-green-100 rounded"></div>
                                    <span>Tersedia</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <div className="w-2 h-2 bg-red-100 rounded"></div>
                                    <span>Disembunyikan</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <div className="w-2 h-2 bg-gray-100 rounded"></div>
                                    <span>Belum terjadwal</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
    );
    
    // Footer component
    const ScheduleFooter = () => (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-0 sm:justify-end">
            <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
                Batal
            </Button>
            <Button onClick={handleSave} className="w-full sm:w-auto">
                Simpan Jadwal
            </Button>
        </div>
    );
    
    // Render based on screen size
    if (isMobile) {
        return (
            <Sheet open={isOpen} onOpenChange={onClose}>
                <SheetContent className="w-full sm:w-[400px] overflow-y-auto">
                    <SheetHeader className="pb-4">
                        <SheetTitle className="text-lg">Jadwal Menu</SheetTitle>
                        <SheetDescription>
                            Atur ketersediaan untuk <strong>{menuItem?.name}</strong>
                        </SheetDescription>
                    </SheetHeader>
                    <ScheduleContent />
                    <div className="mt-6 pt-4 border-t">
                        <ScheduleFooter />
                    </div>
                </SheetContent>
            </Sheet>
        );
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Jadwal Menu</DialogTitle>
                    <DialogDescription>
                        Atur ketersediaan untuk <strong>{menuItem?.name}</strong>
                    </DialogDescription>
                </DialogHeader>
                <ScheduleContent />
                <DialogFooter>
                    <ScheduleFooter />
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
