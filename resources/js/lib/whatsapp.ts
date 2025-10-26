import { type CartItem, type BankAccount } from '@/types';
import { formatPrice } from '@/data/mock-store-data';

export function formatWhatsAppMessage(
    cartItems: CartItem[],
    total: number,
    customerName: string,
    customerPhone: string,
    notes: string | undefined,
    businessName: string,
    appName: string,
    appUrl: string,
    bankAccount: BankAccount | undefined
): string {
    // Format customer phone number
    const formattedPhone = formatPhoneNumber(customerPhone);

    // Build item list
    let itemsList = '';
    cartItems.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        itemsList += `${index + 1}. *${item.name}*\n   Jumlah: ${item.quantity} porsi\n   Harga: Rp ${item.price.toLocaleString('id-ID')} x ${item.quantity}\n   Subtotal: Rp ${subtotal.toLocaleString('id-ID')}\n\n`;
    });

    // Format total
    const formattedTotal = total.toLocaleString('id-ID');

    // Build payment instructions
    let paymentInstructions = '';
    if (bankAccount) {
        paymentInstructions = `
--- INSTRUKSI PEMBAYARAN ---
Silakan transfer ke rekening berikut:

Bank: ${bankAccount.bank_name}
Atas Nama: ${bankAccount.account_holder}
No. Rekening: ${bankAccount.account_number}

Total: Rp ${formattedTotal}

Mohon kirim bukti transfer setelah pembayaran.
`;
    }

    // Build complete message
    const message = `*Pesanan Baru dari ${appName}*
*${businessName}*

*Informasi Pelanggan:*
Nama: ${customerName}
No. WhatsApp: ${formattedPhone}

*Detail Pesanan:*
${itemsList}${'-'.repeat(30)}
*Total Pembayaran:*
*Rp ${formattedTotal}*
${'-'.repeat(30)}${paymentInstructions}
Terima kasih!`;
    return message;
}

export function generateWhatsAppUrl(phoneNumber: string, message: string): string {
    // Remove any + sign and ensure proper format
    const cleanPhone = phoneNumber.replace(/^\+/, '');

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);

    // Generate WhatsApp URL
    return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export function formatPhoneNumber(phone: string): string {
    // Remove any non-digit characters except +
    let cleaned = phone.replace(/[^\d+]/g, '');

    // If starts with 0, convert to +62
    if (cleaned.startsWith('0')) {
        cleaned = cleaned.replace(/^0/, '+62');
    }

    // If doesn't start with +, add it
    if (!cleaned.startsWith('+')) {
        cleaned = `+62${cleaned}`;
    }

    return cleaned;
}

export function validatePhoneNumber(phone: string): boolean {
    // Indonesian phone number validation
    // Allow formats: 08xxx, +62xxx, 628xxx
    const patterns = [
        /^08\d{8,11}$/,        // 08xxxxxxxxxx
        /^\+628\d{8,11}$/,     // +628xxxxxxxxxx
        /^628\d{8,11}$/,       // 628xxxxxxxxxx
    ];

    return patterns.some(pattern => pattern.test(phone));
}

