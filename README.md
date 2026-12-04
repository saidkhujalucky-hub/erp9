# Xarajatlarni boshqarish tizimi

Next.js (App Router) va TypeScript asosidagi xarajatlar ilovasi: CRUD, qidiruv, filter, saralash va pagination.

## Local ishga tushirish

Node.js 20.9 yoki yangiroq versiya kerak.

```bash
npm install
npm run dev
```

Brauzerda: http://localhost:3000

## Live URL

> Deploydan keyin shu yerga yozing.

## Sahifalar

| Route | Mazmun |
|---|---|
| `/` | Bosh sahifa |
| `/expenses` | Ro‘yxat, qidiruv, filter, sort, pagination |
| `/expenses/add` | Yangi xarajat |
| `/expenses/[id]` | Tafsilot |
| `/expenses/edit/[id]` | Tahrirlash |

## API

| Method | Endpoint |
|---|---|
| GET, POST | `/api/expenses` |
| GET, PATCH, DELETE | `/api/expenses/[id]` |

Query misoli: `/expenses?search=taxi&category=Transport&minAmount=10000&maxAmount=90000&sort=date-desc&page=1`

## Eslatma

Ma’lumotlar server xotirasidagi arrayda saqlanadi. Server qayta ishga tushsa (Vercel’da ham), boshlang‘ich holatga qaytadi.
