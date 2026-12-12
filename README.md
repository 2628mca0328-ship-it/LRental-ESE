# Land-Rental — land marketplace

Land-Rental is a full-stack land-rental marketplace for finding and contacting land owners.

## Run in VS Code

1. Open the project folder in VS Code.
2. Install Node.js 20 or newer.
3. In the VS Code terminal run:

   ```powershell
   npm install
   Copy-Item .env.example .env
   npm run dev
   ```

4. Open `http://localhost:5173`. The Express API runs at `http://localhost:4000`.

The SQLite database is created at `server\data\lrental.sqlite`. Existing databases are migrated automatically; user accounts, land, wishlists, site visit requests, profiles, inquiries and chat messages persist between restarts.

## Account access and password recovery

Renter accounts and the first admin account are active immediately. On the **Get started** account-creation page, choose **Admin** to create the first admin account, then sign in with that Gmail address and password. After initial setup, additional admin accounts can only be created by a signed-in admin from the dashboard. The admin sign-in page also links to first-admin setup. Email verification is not required. The login page includes a **Forgot password?** link. Configure SMTP in `.env` only if you want password-reset emails:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER` and `SMTP_PASSWORD`
- `MAIL_FROM` (defaults to `SMTP_USER`)
- `APP_URL` (the browser-facing site address; use `http://localhost:5173` for local development)

For Gmail SMTP, use a Google App Password rather than your regular Gmail password. Keep SMTP credentials private and never commit `.env`. Password reset links expire after one hour. Existing accounts are migrated so they can sign in without verification.

## Sign in

- Admin: `http://localhost:5173/admin/login`
- On a new database, choose **Create admin account** to set up the first administrator. This public setup is disabled once an admin account exists.
- Additional admins: sign in as an administrator and choose **Create admin account** on the admin dashboard. Only signed-in administrators can create another admin.
- Renters: create an account at `/register` with an email ending in `@gmail.com` and a password of at least 8 characters.

Choose **Admin** or **Renter / User** on the shared sign-in screen before entering credentials. Existing databases retain their current admin accounts; the first-admin setup is only available when no admin account exists. Set a strong `JWT_SECRET` in `.env` before sharing the app.

## Features

- Admin creates and edits land-only listings (agriculture, residential land, orchard, commercial or recreation) with area, location, monthly price, photo upload/image URL, land benefits, owner name and owner Gmail. The admin listing table shows each land owner's name. Unsupported property categories are rejected.
- Sample listings use distinct landscape photographs and clearly marked demo owner names; their monthly rents were increased by ₹15,000. Replace sample owner details with real information before sharing the site.
- Listing detail pages show a photo gallery, map, availability, amenities, and owner contact options. Admin can upload a cover image and up to four additional gallery photos (2 MB each).
- Search by area/city, category, price range, area range, availability and amenities; sort by newest, price or land size. Several matching lands appear together. **Show another mix** shuffles database listings. Newly added listings persist and become discoverable.
- Renters can save favorite lands to a persistent wishlist, compare up to three listings, request and cancel future site visits, send inquiries, email the listed owner directly, or open a persistent in-app chat. The renter dashboard shows wishlist items, visit requests and inquiry history.
- The in-app chat is listing-specific. Because owners are entered as contact details rather than given accounts, chat replies are handled from the admin owner-inbox as the owner's representative. The owner's Gmail is available to signed-in renters for direct email.
- Renter profiles are private by default. Each renter can opt in to sharing their name, phone, city or bio. Account email is never included in the shared profile; wishlist and personal inquiry history are private.
- Responsive layouts for phones, tablets, laptops and desktops, with a simple centered sign-in design, login-required access, mobile navigation, theme toggle, SQLite storage and REST API.

## Production

```powershell
npm run build
npm start
```

The production server serves the built website and API on port `4000`. Before deployment, set a strong random `JWT_SECRET`, configure SMTP, update administrator credentials, set `APP_URL` to the public HTTPS address, and use HTTPS.
