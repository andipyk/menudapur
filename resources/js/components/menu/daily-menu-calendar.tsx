import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DailyMenuCalendarProps {
    selectedDate: string;
    onDateChange: (date: string) => void;
    className?: string;
}

export function DailyMenuCalendar({ selectedDate, onDateChange, className }: DailyMenuCalendarProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate));
    
    const today = new Date();
    const selectedDateObj = new Date(selectedDate);
    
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
    
    const isToday = (date: Date) => {
        return date.toDateString() === today.toDateString();
    };
    
    const isSelected = (date: Date) => {
        return date.toDateString() === selectedDateObj.toDateString();
    };
    
    const isPastDate = (date: Date) => {
        return date < today && !isToday(date);
    };
    
    const formatDate = (date: Date) => {
        return date.toISOString().split('T')[0];
    };
    
    const days = getDaysInMonth(currentMonth);
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    return (
        <Card className={cn('w-full max-w-sm', className)}>
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">
                        {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                    </CardTitle>
                    <div className="flex items-center space-x-1">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigateMonth('prev')}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigateMonth('next')}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-0">
                {/* Day names header */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                    {dayNames.map(day => (
                        <div key={day} className="text-center text-sm font-medium text-muted-foreground py-1">
                            {day}
                        </div>
                    ))}
                </div>
                
                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-1">
                    {days.map((date, index) => {
                        if (!date) {
                            return <div key={index} className="h-8" />;
                        }
                        
                        return (
                            <Button
                                key={date.toISOString()}
                                variant="ghost"
                                size="sm"
                                className={cn(
                                    'h-8 w-8 p-0 text-sm font-normal',
                                    isSelected(date) && 'bg-primary text-primary-foreground hover:bg-primary/90',
                                    isToday(date) && !isSelected(date) && 'bg-accent text-accent-foreground',
                                    isPastDate(date) && 'text-muted-foreground opacity-50',
                                    !isPastDate(date) && !isSelected(date) && 'hover:bg-accent'
                                )}
                                onClick={() => {
                                    if (!isPastDate(date)) {
                                        onDateChange(formatDate(date));
                                    }
                                }}
                                disabled={isPastDate(date)}
                            >
                                {date.getDate()}
                            </Button>
                        );
                    })}
                </div>
                
                {/* Quick date buttons */}
                <div className="flex flex-wrap gap-2 mt-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDateChange(formatDate(today))}
                        className="text-xs"
                    >
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        Today
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                            const tomorrow = new Date(today);
                            tomorrow.setDate(today.getDate() + 1);
                            onDateChange(formatDate(tomorrow));
                        }}
                        className="text-xs"
                    >
                        Tomorrow
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
