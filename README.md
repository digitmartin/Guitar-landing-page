# Maly Guitar Shop — Cash on Delivery Funnel

A Next.js App Router storefront for ordering a guitar with Cash on Delivery. It includes the landing page, checkout, order API, Google Sheets persistence, professional SMTP email notifications, and a thank-you page.

## Run locally

1. Install Node.js 18.17+.
2. Copy `.env.example` to `.env.local` and fill in every required value.
3. Run `npm install`, then `npm run dev`.
4. Visit `http://localhost:3000`.

## Google Spreadsheet setup

1. Create a Google Sheet and make a tab named `Orders` (or select another name and use it in `GOOGLE_SHEET_TAB_NAME`).
2. Put these headers in row 1, in this order: `Order ID`, `Date & Time`, `Customer Name`, `Phone Number`, `Email Address`, `Exact Location`, `Product Name`, `Quantity`, `Price Per Piece`, `Total Price`, `Payment Method`, `Order Status`, `Notes`.
3. Create a Google Cloud service account, enable the **Google Sheets API**, and create a JSON key. Use its `client_email` for `GOOGLE_SERVICE_ACCOUNT_EMAIL` and its `private_key` for `GOOGLE_PRIVATE_KEY`. In `.env.local`, keep escaped line breaks (`\\n`) in the private key.
4. Share the spreadsheet with the service account email as an **Editor**.
5. Copy the spreadsheet ID from the URL between `/d/` and `/edit` into `GOOGLE_SHEET_ID`.
6. In Google Sheets, choose **Data → Create a filter**. For the Order Status column, select **Data → Data validation → Dropdown** and add: `New Order`, `Order Confirmed`, `Order Ongoing`, `Delivered`, `Cancelled`.

## Email setup

This app uses Nodemailer SMTP. Enter your SMTP details in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS`. For Gmail SMTP, use an [App Password](https://support.google.com/accounts/answer/185833) rather than your normal Google password. Set `BUSINESS_EMAIL` to receive order notifications and `EMAIL_FROM` to a verified sender address (for Gmail, normally the same Gmail address).

## Test an order

With valid Google and SMTP environment variables, run the app, choose a quantity, fill checkout details, and submit. A successful order means: a row is appended to your sheet, the business notification is received, the customer confirmation is received, and the browser redirects to `/thank-you`. If any required provider call fails, the API returns an error and checkout stays open. Note that a row may already exist if Sheets succeeds but a later email delivery fails; check server logs and resolve the mail setup before retrying.

## Deploy to Vercel

1. Push this project to GitHub and import it in [Vercel](https://vercel.com/new).
2. Add all values from `.env.example` under **Project Settings → Environment Variables**. Never commit `.env.local`.
3. Set `NEXT_PUBLIC_SITE_URL` and `FRONTEND_URL` to your final deployed URL, without a trailing slash.
4. Deploy. Confirm the production Google Sheet is shared with the same service account and place a test order.

## Routes

- `/` — landing page
- `/checkout` — COD checkout
- `/thank-you` — successful-order confirmation
- `/api/order` — server-only POST order endpoint
