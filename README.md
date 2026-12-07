
 # InstaPay El-Gamaaya

A React front end for a receivables and collections app: customers send payment receipts over WhatsApp and staff check them against open invoices. The demo app is branded CollectionOS inside.

**Live demo: https://instapay-elgamaaya.vercel.app/**

## What it does

- **Sign in**: email or phone number with password, show/hide password, Google sign-in button, link to password reset.
- **Password reset** and a **two-factor** screen with a 6-digit code input and a 45-second resend timer.
- **Dashboard**: summary stats, collection trend, payment methods breakdown, channel performance, overdue card, insights and recent payments.
- **Receivables**: invoices with All / Overdue / Due soon / Pending / Paid tabs, search, an aging bar (under 7, 7 to 30, over 30 days) and an add-invoice modal.
- **Payments**: payments with verification status (Pending, Confirmed, Under review, Rejected), method filters, a date filter and a record-payment modal. Approving a payment applies it to that customer's open invoices, oldest first, and marks them paid when covered.
- **WhatsApp inbox**: chat list, conversation window and customer details panel, with unread counts and branch, status and date filters.
- **Settings**: profile, WhatsApp, notifications and data sections; the data section restores the sample data.

## Stack

React 19 (JavaScript, JSX), Vite 8, Tailwind CSS 4 with the Vite plugin, React Router 7, Recharts for the charts, lucide-react for icons, ESLint.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` builds for production, `npm run preview` serves the build, and `npm run lint` runs ESLint.

## Notes

This is a front-end demo with no backend: customers, invoices and payments are sample data defined in `src/context/DataContext.jsx` and kept in the browser's localStorage. The dashboard is laid out right-to-left, and the customer conversations and dates are in Arabic.
