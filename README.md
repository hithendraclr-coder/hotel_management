# SpiceDesk Grand — Hotel Menu, Queue Token & Secure Admin Portal (v3)

A complete, offline-ready Hotel & Hostel Management web app built with **vanilla HTML, CSS, and JavaScript** (`localStorage` + `sessionStorage` + Web Crypto SHA-256).

## Features
- **Unified Sign-In Portal:** Separate **Customer Portal** (Sign In / Create Account / Guest) and **Admin Portal** (Admin Sign In / Separate Create Admin Account).
- **No Hardcoded Admin Password:** No admin credentials are shown in the UI or code. On first run, go to **Admin Portal → Create Admin Account** to set your own secure admin login (stored as a SHA-256 hash).
- **Customer View:** Visual menu card with dish images (auto offline SVG artwork or custom image URLs), prices, Veg/Non-Veg tags, **Hostel & Hotel Facilities**, and basket ordering to generate a queue token.
- **Admin-Only View:** Only logged-in admins can see all customer tokens (`Token #1` → every item ordered, unit price, quantity, GST, total bill), mark orders `Preparing → Served → Paid`, collect payment (`UPI / Cash / Card`), add/edit/remove menu items and facilities, export CSV reports, and edit **Hotel Name / Settings**.

## How to Run
1. Extract the ZIP file.
2. Open `index.html` in any modern browser.
3. Click **Admin Portal → Create Admin Account** to register your admin login first.
4. Push the folder to GitHub and enable **GitHub Pages** to host online.
