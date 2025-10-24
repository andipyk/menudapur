import { type ReactNode } from 'react';
import { Head } from '@inertiajs/react';

interface StoreLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function StoreLayout({ children, title }: StoreLayoutProps) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Head title={title} />
            <div className="flex min-h-screen flex-col">
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </div>
    );
}
