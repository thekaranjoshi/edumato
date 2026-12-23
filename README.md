# Edumato

A restaurant finder and table booking web app built with the MERN stack (MongoDB, Express, React, Node.js).

**Live demo:** https://thekaranjoshi.github.io/edumato/

The demo runs entirely in your browser: GitHub Pages cannot host a backend, so an in-browser mock API stores accounts and bookings in `localStorage`. Use the **Use demo account** button on the login page, or register your own. Please do not enter real personal details.

> I built this in 2020 by following a course project during my Edureka full-stack internship, and also submitted it as my 7th-semester college minor project. Updated in 2026 with AI assistance (Claude) for security fixes, dependency upgrades, a demo mode and a visual design refresh.

All restaurants, addresses and phone numbers in the sample data are fictional.

## Screenshots

| Home | Listing with filters |
| --- | --- |
| ![Home page](docs/screenshots/home.png) | ![Restaurant listing](docs/screenshots/listing.png) |

| Restaurant details | Place a booking |
| --- | --- |
| ![Restaurant details](docs/screenshots/details.png) | ![Booking form](docs/screenshots/booking.png) |

| Login | Booking list |
| --- | --- |
| ![Login page](docs/screenshots/login.png) | ![Booking list](docs/screenshots/orders.png) |

### On a phone

| Home | Listing | Details | Bookings |
| --- | --- | --- | --- |
| <img src="docs/screenshots/mobile-home.png" alt="Home on a phone" width="190"> | <img src="docs/screenshots/mobile-listing.png" alt="Listing on a phone" width="190"> | <img src="docs/screenshots/mobile-details.png" alt="Restaurant details on a phone" width="190"> | <img src="docs/screenshots/mobile-bookings.png" alt="Booking list on a phone" width="190"> |

## Features

- Search by city, then jump to a restaurant
- Browse by meal type (breakfast, lunch, dinner, snacks, drinks, nightlife)
- Filter the listing by cuisine and cost for two, together or separately
- Restaurant details with picture carousel, overview and contact tabs
- Register, log in, view profile, log out
- Book a table for 1 to 4 people and see your bookings
- Responsive layout for phones, tablets and desktops
- Admin page to add a city; admin-only API to add restaurants

There is no menu, cart or payment: this is table booking, not food ordering.

## Tech stack

- **Frontend:** React 19, React Router 8, Bootstrap 5 (CSS), react-tabs, Vite 8
- **Backend:** Node.js, Express 5, Mongoose 9, JSON Web Tokens, bcryptjs, helmet, express-rate-limit
- **Database:** MongoDB

## Setup on Windows

### 1. Install

- [Node.js](https://nodejs.org/) 22.22 or newer (the LTS installer is fine)
- [Git](https://git-scm.com/download/win)
- A database, either of:
  - **Local:** [MongoDB Community Server](https://www.mongodb.com/try/download/community). Keep "Install MongoDB as a Service" ticked so it starts by itself. MongoDB 8 needs Windows 11; on Windows 10 pick a 7.0 release.
  - **Cloud:** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster. Copy its connection string and add `/edumato` before the `?`.

### 2. Get the code

```powershell
git clone https://github.com/thekaranjoshi/edumato.git
cd edumato
```

### 3. Backend

```powershell
cd backend
npm install
copy .env.example .env
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
notepad .env
```

In `.env`, paste the generated text after `JWT_SECRET=`. With Atlas, also replace `MONGO_URI`.

Import the sample data, then start the server:

```powershell
npm run seed
npm start
```

`npm run seed` loads the JSON files in `database/`. It replaces the city, cuisine, meal type and restaurant collections and leaves users and bookings alone.

The API now runs on http://localhost:8900.

### 4. Frontend

In a second terminal:

```powershell
cd edumato\frontend
npm install
npm start
```

Open http://localhost:3000.

If PowerShell says running scripts is disabled, use `npm.cmd` instead of `npm`, or use Command Prompt.

### 5. Admin account (optional)

Registration always creates a normal user. To create an admin (or promote an existing account):

```powershell
cd backend
npm run create-admin
```

Log in with that account to open the admin page.

### Demo mode locally (no database needed)

```powershell
cd frontend
npm install
npm run start:demo
```

Then open http://localhost:3000/edumato/.

## Configuration

| File | Variable | Purpose | Default |
| --- | --- | --- | --- |
| `backend/.env` | `JWT_SECRET` | Signs login tokens, 32+ characters | required |
| | `MONGO_URI` | Database connection string | `mongodb://127.0.0.1:27017/edumato` |
| | `PORT` | API port | `8900` |
| | `CLIENT_ORIGIN` | Frontend origin(s) allowed by CORS | `http://localhost:3000` |
| | `AUTH_RATE_LIMIT` | Register/login attempts per 15 minutes | `30` |
| `frontend/.env.local` | `VITE_API_URL` | Backend address | `http://localhost:8900` |

## API

Send the login token in the `x-access-token` header.

| Method | Path | Access |
| --- | --- | --- |
| POST | `/register`, `/login` | public |
| GET | `/location`, `/mealtype`, `/cuisine`, `/restaurant`, `/restaurantDetails/:id`, `/restaurantlist/:mealtype` | public |
| GET | `/userInfo` | logged in |
| POST | `/placeorder` | logged in |
| GET | `/orders` | logged in (own bookings; admins see all) |
| GET | `/users` | admin |
| POST | `/addcity`, `/addrestaurant` | admin |

## Project layout

```
backend/     Express API, Mongoose schemas, seed and admin scripts
frontend/    React app (src/api holds the real and the demo API)
database/    Fictional sample data as JSON
docs/        Screenshots
```

## Deploying the demo

`.github/workflows/deploy.yml` builds the demo and publishes it to GitHub Pages on every push to `main`. In the repository, set **Settings → Pages → Source** to **GitHub Actions** once.
