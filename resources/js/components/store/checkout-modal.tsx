import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { type CheckoutFormData, type BankAccount } from '@/types';
import { validatePhoneNumber } from '@/lib/whatsapp';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: CheckoutFormData) => void;
    bankAccounts?: BankAccount[];
}

export function CheckoutModal({ isOpen, onClose, onSubmit, bankAccounts = [] }: CheckoutModalProps) {
    const [formData, setFormData] = useState<CheckoutFormData>({
        customerName: '',
        customerPhone: '',
        notes: '',
        selectedBankAccountId: undefined,
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const handleChange = (field: keyof CheckoutFormData, value: string | number | undefined) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        const newErrors: { [key: string]: string } = {};

        if (!formData.customerName.trim()) {
            newErrors.customerName = 'Nama harus diisi';
        }

        if (!formData.customerPhone.trim()) {
            newErrors.customerPhone = 'Nomor HP harus diisi';
        } else if (!validatePhoneNumber(formData.customerPhone)) {
            newErrors.customerPhone = 'Format nomor HP tidak valid. Gunakan format: 08xxx, +62xxx, atau 628xxx';
        }

        if (!formData.selectedBankAccountId) {
            newErrors.selectedBankAccountId = 'Pilih rekening tujuan pembayaran';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Submit the form
        onSubmit(formData);
    };

    const handleClose = () => {
        setFormData({
            customerName: '',
            customerPhone: '',
            notes: '',
            selectedBankAccountId: undefined,
        });
        setErrors({});
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Informasi Pelanggan</DialogTitle>
                    <DialogDescription>
                        Silakan isi data pelanggan untuk melanjutkan checkout ke WhatsApp
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="customerName">
                            Nama Pelanggan <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="customerName"
                            type="text"
                            placeholder="Masukkan nama"
                            value={formData.customerName}
                            onChange={(e) => handleChange('customerName', e.target.value)}
                            aria-invalid={!!errors.customerName}
                        />
                        {errors.customerName && (
                            <p className="text-sm text-red-500">{errors.customerName}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="customerPhone">
                            No. HP Pelanggan <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="customerPhone"
                            type="tel"
                            placeholder="08xxx atau +62xxx"
                            value={formData.customerPhone}
                            onChange={(e) => handleChange('customerPhone', e.target.value)}
                            aria-invalid={!!errors.customerPhone}
                        />
                        {errors.customerPhone && (
                            <p className="text-sm text-red-500">{errors.customerPhone}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label>
                            Pilih Rekening Tujuan <span className="text-red-500">*</span>
                        </Label>
                        <div className="space-y-2">
                            {bankAccounts.map((account) => (
                                <label
                                    key={account.id}
                                    className={`flex items-start gap-3 p-3 border rounded-md cursor-pointer transition-colors ${
                                        formData.selectedBankAccountId === account.id
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="bankAccount"
                                        value={account.id}
                                        checked={formData.selectedBankAccountId === account.id}
                                        onChange={() => handleChange('selectedBankAccountId', account.id)}
                                        className="mt-1"
                                    />
                                    <div className="flex-1">
                                        <div className="font-semibold text-gray-900">
                                            {account.bank_name}
                                        </div>
                                        <div className="text-sm text-gray-600 mt-1">
                                            Atas Nama: {account.account_holder}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            No. Rekening: {account.account_number}
                                        </div>
                                    </div>
                                </label>
                            ))}
                        </div>
                        {errors.selectedBankAccountId && (
                            <p className="text-sm text-red-500">{errors.selectedBankAccountId}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="notes">Catatan (Opsional)</Label>
                        <Textarea
                            id="notes"
                            placeholder="Tuliskan catatan khusus untuk pesanan..."
                            value={formData.notes || ''}
                            onChange={(e) => handleChange('notes', e.target.value)}
                            rows={3}
                        />
                    </div>

                    <DialogFooter className="gap-2">
                        <Button type="button" variant="outline" onClick={handleClose}>
                            Batal
                        </Button>
                        <Button type="submit">Kirim ke WhatsApp</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

