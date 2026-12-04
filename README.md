# Xinux sayti

Xinux hamjamiyatining rasmiy sayti. Sayt Next.js, Nextra va MDX asosida qurilgan. Asosiy sahifalar, qo'llanmalar, relizlar, ilovalar va yuklash bo'limi shu repoda yuritiladi.

## Talablar

- Node.js 20.9 yoki undan yangiroq
- pnpm 9 yoki undan yangiroq
- Ixtiyoriy: Nix (flake orqali bir xil muhitni olish uchun)

## O'rnatish

```bash
git clone https://github.com/SvRvS3003/xinux-website.git
cd xinux-website
pnpm install
```

Nix ishlatilsa:

```bash
nix develop
pnpm install
```

## Lokal ishga tushirish

```bash
pnpm dev
```

Brauzerda `http://localhost:3000` manzilini oching. Turbopack orqali sahifalar avtomatik yangilanadi.

Foydali buyruqlar:

| Buyruq | Vazifasi |
| --- | --- |
| `pnpm dev` | Lokal server, o'zgarishlarni kuzatadi |
| `pnpm build` | Standalone build va Pagefind indeksini yig'adi |
| `pnpm start` | Yig'ilgan buildni lokal tekshiradi |
| `pnpm exec tsc --noEmit` | TypeScript tekshiruvi |

### Standalone buildni ishga tushirish

`pnpm build` standart holatda `output: "standalone"` rejimida yig'iladi. To'liq nusxani lokal tekshirish uchun statik fayllarni standalone papkasiga ko'chiring:

```bash
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
node .next/standalone/server.js
```

Nix paketi `default.nix` ichida bu qadamlar avtomatik bajariladi.

## GitHub Pages uchun build

Statik eksportda API route'lar mavjud bo'lmaydi. Shuning uchun `scripts/build-pages.sh` build vaqtida `app/api` papkasini vaqtincha chetga oladi va oxirida joyiga qaytaradi.

```bash
bash scripts/build-pages.sh
```

Natija `out/` papkasida bo'ladi. Subpath bilan joylashtirish uchun:

```bash
BASE_PATH=/xinux-website bash scripts/build-pages.sh
```

Windows'da skriptni WSL yoki Git Bash orqali ishga tushiring.

## Muhit o'zgaruvchilari

| O'zgaruvchi | Ma'nosi |
| --- | --- |
| `BASE_PATH` | Sayt qaysi subpath'da joylashishini belgilaydi, masalan `/xinux-website` |
| `STATIC_EXPORT` | `1` bo'lsa, Next.js statik eksport qiladi |

## Loyiha tuzilishi

```
app/            Sahifalar va MDX kontent
components/     Interfeys komponentlari
data/           Ilovalar va relizlar ma'lumotlari
lib/            Yordamchi funksiyalar
public/         Rasmlar, ikonkalar va statik fayllar
scripts/        Build skriptlari
styles.css      Umumiy stillar
```

## Sahifa qo'shish

1. `app/<manzil>/page.mdx` faylini yarating.
2. Fayl boshiga `title` va `description` yozing.
3. Sahifa menyuda ko'rinishi kerak bo'lsa, `app/_meta.ts` fayliga yozuv qo'shing.
4. `pnpm dev` bilan natijani tekshiring.

## Tarjimalar

Interfeys uchun uch til mavjud: o'zbek (`uz`), ingliz (`en`) va rus (`ru`). Hozircha header va footer matnlari tarjima qilingan, sahifa kontenti o'zbek tilida qoladi.

Matnlar `components/i18n.tsx` faylida saqlanadi. Yangi matn qo'shish uchun uch til uchun kalit yarating va komponentda `t("kalit")` orqali chaqiring. Tanlangan til brauzer xotirasida saqlanadi va sahifa ochilganda tiklanadi.

## Ilovalar bo'limi

Ilovalar ro'yxati `data/apps.ts` faylida. Yangi ilova qo'shish uchun:

1. `data/apps.ts` ga yozuv qo'shing.
2. `app/apps/<slug>/page.mdx` faylini yarating.
3. `app/apps/_meta.ts` ga sarlavhani qo'shing.
4. Ikonkani `public/apps/` papkasiga joylang.

## Yuklash bo'limi

Yuklash sahifasi Hydra'dagi `installer/stable` va `installer/unstable` jobset'laridan oxirgi buildni oladi. So'rovlar `lib/hydra.ts` orqali bajariladi.

- Statik buildda ma'lumot build vaqtida olinadi va HTML ichiga yoziladi.
- Serverda ishlaganda sahifa ochilgach `/api/hydra` orqali ma'lumot yangilanadi.
- Hydra javob bermasa, foydalanuvchiga xatolik kartasi va Hydra'ga havola ko'rsatiladi.

## Litsenziya

Loyiha CC BY 4.0 litsenziyasi ostida tarqatiladi.

## Eslatma

`pnpm-lock.yaml` o'zgargan bo'lsa, uni commit qilishdan oldin `pnpm install` bilan qayta tekshiring. Build natijalari (`out/`, `.next/`) repoga qo'shilmaydi.
