This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

A mock application that generates professional PDF invoices for [shopgarage.com](https://www.shopgarage.com) fire truck listings.  
Users can paste a Garage listing URL and generate an invoice that can be previewed in the browser or downloaded directly.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
## Usage
1. paste a valid garage listing URL
2. click "Get PDF Invoice"
3. choose "Preview" or "Download" 
4. your pdf invoice will be generated with unique hex number

## Limitations
1. can only handle invoice generation for one item
2. item details are mocked and loaded from inventory.json
3. invoice number is stored in json, so two users cannot update at the same time
4. no customer info is stored
5. uuid pattern matching is fragile

## Mock Data
- uuid data is mocked, real links that will work are:
    - https://www.shopgarage.com/listing/2002-Pierce-Enforcer-Engine-1500-8cfb003f-eb2f-4369-8ad3-9571bf72efc2
    - https://www.shopgarage.com/listing/2001-Pierce-Dash-100-Aerial-40705dfd-6d7e-42ee-b8d4-73b3891fb3d0
- mock inventory data is stored in ..lib/inventory.json

## Invoice Numbering
- invoices use a 6-character hex value (e.g. 000001, 00000A, 0000FF)
- numbers are persisted in lib/invoiceCounter.json
- resetting or deleting this file resets the counter