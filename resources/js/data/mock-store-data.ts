import { 
    Utensils, 
    Coffee, 
    IceCream, 
    Apple, 
    ChefHat,
    Pizza,
    Wine,
    type LucideIcon 
} from 'lucide-react';
import { type Business, type Category, type MenuItem } from '@/types';

// Mock businesses data
export const mockBusinesses: Business[] = [
    {
        id: 1,
        slug: 'warung-bu-ani',
        name: 'Warung Bu Ani',
        description: 'Masakan rumahan tradisional yang lezat dan terjangkau',
        logo: '/images/warung-bu-ani-logo.png',
        whatsapp: '6289686363519',
        bank_accounts: [
            {
                id: 1,
                bank_name: 'BCA',
                account_holder: 'Andi Syafrianda',
                account_number: '1234567890'
            },
            {
                id: 2,
                bank_name: 'Bank Mandiri',
                account_holder: 'Andi Syafrianda',
                account_number: '0987654321'
            }
        ]
    },
    {
        id: 2,
        slug: 'warung-mak-sari',
        name: 'Warung Mak Sari',
        description: 'Hidangan nusantara dengan cita rasa autentik',
        logo: '/images/warung-mak-sari-logo.png',
        whatsapp: '628986363519',
        bank_accounts: [
            {
                id: 3,
                bank_name: 'BNI',
                account_holder: 'Mak Sari',
                account_number: '5555555555'
            },
            {
                id: 4,
                bank_name: 'BCA',
                account_holder: 'Mak Sari',
                account_number: '4444444444'
            }
        ]
    },
    {
        id: 3,
        slug: 'rumah-makan-sederhana',
        name: 'Rumah Makan Sederhana',
        description: 'Makanan sehat dan bergizi untuk keluarga',
        logo: '/images/rumah-makan-sederhana-logo.png',
        whatsapp: '6281234567890',
        bank_accounts: [
            {
                id: 5,
                bank_name: 'BRI',
                account_holder: 'PT Rumah Makan Sederhana',
                account_number: '7777777777'
            }
        ]
    }
];

// Mock categories data
export const mockCategories: Category[] = [
    { id: 1, name: 'Makanan Utama', icon: Utensils, business_id: 1 },
    { id: 2, name: 'Lauk Pauk', icon: ChefHat, business_id: 1 },
    { id: 3, name: 'Sayuran', icon: Apple, business_id: 1 },
    { id: 4, name: 'Minuman', icon: Coffee, business_id: 1 },
    { id: 5, name: 'Dessert', icon: IceCream, business_id: 1 },
    { id: 6, name: 'Makanan Utama', icon: Utensils, business_id: 2 },
    { id: 7, name: 'Lauk Pauk', icon: ChefHat, business_id: 2 },
    { id: 8, name: 'Minuman', icon: Coffee, business_id: 2 },
    { id: 9, name: 'Makanan Utama', icon: Utensils, business_id: 3 },
    { id: 10, name: 'Sayuran', icon: Apple, business_id: 3 },
    { id: 11, name: 'Minuman', icon: Coffee, business_id: 3 }
];

// Extended mock menu items with images
export const mockMenuItems: MenuItem[] = [
    {
        id: 1,
        name: 'Nasi Goreng Spesial',
        description: 'Nasi goreng dengan telur, ayam, dan sayuran segar',
        price: 25000,
        category_id: 1,
        is_best_seller: true,
        is_visible: true,
        availability_type: 'always',
        created_at: '2024-01-15',
    },
    {
        id: 2,
        name: 'Soto Ayam',
        description: 'Soto ayam dengan kuah kuning yang segar dan nikmat',
        price: 20000,
        category_id: 1,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'scheduled',
        visibility_schedule: [
            { date: '2025-01-24', is_visible: true },
            { date: '2025-01-25', is_visible: true },
            { date: '2025-01-26', is_visible: false },
            { date: '2025-01-27', is_visible: true },
            { date: '2025-01-28', is_visible: false },
        ],
        created_at: '2024-01-20',
    },
    {
        id: 3,
        name: 'Gado-Gado',
        description: 'Sayuran segar dengan saus kacang yang lezat',
        price: 18000,
        category_id: 3,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'always',
        created_at: '2024-02-01',
    },
    {
        id: 4,
        name: 'Rendang Daging',
        description: 'Daging sapi yang dimasak dengan bumbu rempah khas Padang',
        price: 35000,
        category_id: 1,
        is_best_seller: true,
        is_visible: true,
        availability_type: 'scheduled',
        visibility_schedule: [
            { date: '2025-01-24', is_visible: false },
            { date: '2025-01-25', is_visible: true },
            { date: '2025-01-26', is_visible: true },
            { date: '2025-01-27', is_visible: false },
            { date: '2025-01-28', is_visible: true },
        ],
        created_at: '2024-02-10',
    },
    {
        id: 5,
        name: 'Es Teh Manis',
        description: 'Teh manis dingin yang menyegarkan',
        price: 8000,
        category_id: 4,
        is_best_seller: true,
        is_visible: true,
        availability_type: 'always',
        created_at: '2024-02-15',
    },
    {
        id: 6,
        name: 'Ayam Bakar',
        description: 'Ayam bakar dengan bumbu kecap yang meresap',
        price: 28000,
        category_id: 2,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'scheduled',
        visibility_schedule: [
            { date: '2025-01-24', is_visible: true },
            { date: '2025-01-25', is_visible: false },
            { date: '2025-01-26', is_visible: true },
            { date: '2025-01-27', is_visible: true },
            { date: '2025-01-28', is_visible: false },
        ],
        created_at: '2024-02-20',
    },
    {
        id: 7,
        name: 'Tempe Goreng',
        description: 'Tempe goreng renyah dengan sambal terasi',
        price: 12000,
        category_id: 2,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'always',
        created_at: '2024-02-25',
    },
    {
        id: 8,
        name: 'Es Jeruk',
        description: 'Jeruk segar dengan es batu yang menyegarkan',
        price: 10000,
        category_id: 4,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'always',
        created_at: '2024-03-01',
    },
    {
        id: 9,
        name: 'Pudding Mangga',
        description: 'Pudding mangga segar dengan saus karamel',
        price: 15000,
        category_id: 5,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'always',
        created_at: '2024-03-05',
    },
    {
        id: 10,
        name: 'Kopi Tubruk',
        description: 'Kopi tubruk tradisional yang nikmat',
        price: 12000,
        category_id: 4,
        is_best_seller: false,
        is_visible: true,
        availability_type: 'always',
        created_at: '2024-03-10',
    }
];

// Helper functions
export function getBusinessBySlug(slug: string): Business | undefined {
    return mockBusinesses.find(business => business.slug === slug);
}

export function getMenusByBusiness(businessId: number): MenuItem[] {
    // For now, all menus belong to business 1 (Warung Bu Ani)
    // In real implementation, this would filter by business_id
    return mockMenuItems.filter(item => item.is_visible);
}

export function getCategoriesByBusiness(businessId: number): Category[] {
    return mockCategories.filter(category => category.business_id === businessId);
}

export function getCategoryById(categoryId: number): Category | undefined {
    return mockCategories.find(category => category.id === categoryId);
}

export function getMenuById(menuId: number): MenuItem | undefined {
    return mockMenuItems.find(item => item.id === menuId);
}

// Format price in Indonesian Rupiah
export function formatPrice(price: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(price);
}

// Generate placeholder image URL
export function getMenuImageUrl(menuId: number): string {
    return `https://picsum.photos/300/200?random=${menuId}`;
}
