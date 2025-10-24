<!-- 39fb5532-ead5-4579-a15a-1a1679b1ff77 436fddce-e4ab-4453-975f-b97059d28de1 -->
# Improve Users Page UI/UX

## Masalah yang Ditemukan (dari screenshot)

**User Detail Sheet:**

- Informasi tidak terstruktur/flat tanpa visual grouping
- Icons dan text tidak aligned dengan baik
- Spacing tidak konsisten antara elemen
- Action buttons terlalu rapat dengan konten
- Tidak ada visual separation antara sections

**Page Layout:**

- Container padding bisa lebih terstruktur
- Header spacing perlu improvement

## Perubahan yang Akan Dilakukan

### 1. Restructure User Detail Sheet (`resources/js/pages/users.tsx` lines 567-634)

**Profile Section (Top):**

- Tambah Card component untuk profile header
- Avatar lebih besar (h-20 w-20) dengan proper spacing
- Badge role di samping nama dengan alignment yang lebih baik
- Proper padding dalam Card (p-6)

**Information Section:**

- Buat Card terpisah untuk Contact Information
- Gunakan proper grid/flex layout dengan consistent spacing
- Each info item menggunakan flex dengan gap-3 dan py-3
- Icons aligned properly dengan text
- Tambah Separator antara items

**Role & Account Section:**

- Card terpisah untuk Role & Account Info
- Consistent layout dengan Contact section
- Proper spacing dan separators

**Actions:**

- Separator sebelum action buttons
- Better spacing (mt-6) untuk pemisahan visual
- Keep button layout yang existing (flex-1)

### 2. Improve Page Container Layout (`resources/js/pages/users.tsx` line 269)

- Ubah padding dari `p-4` menjadi `p-4 md:p-6` untuk responsive spacing
- Add proper gap hierarchy: `gap-6` instead of `gap-4` untuk better breathing room

### 3. Enhance Header Section (`resources/js/pages/users.tsx` lines 271-282)

- Add bottom padding/margin untuk better separation (pb-2)
- Keep existing structure tapi improve spacing

### 4. Polish Table Container (`resources/js/pages/users.tsx` line 299)

- Keep existing border style (sudah bagus)
- Pastikan consistent dengan dashboard pattern

## File yang Akan Diubah

- `resources/js/pages/users.tsx` (main changes in User Detail Sheet section lines 567-634)

## Import Components yang Diperlukan

Already imported:

- Card, CardHeader, CardTitle, CardDescription, CardContent components
- Separator component

Need to verify and add if missing from imports.

### To-dos

- [ ] Add Card and Separator component imports to users.tsx if not already present
- [ ] Restructure User Detail Sheet with Card components for Profile, Contact Info, and Role sections with proper spacing and separators
- [ ] Improve page container padding and gap spacing for better hierarchy
- [ ] Add better spacing to header section
- [ ] Test changes in browser and take screenshot for comparison