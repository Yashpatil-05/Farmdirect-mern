# FarmDirect - B2B Farm-to-Restaurant Platform

A MERN stack application that connects local farmers directly with restaurants for bulk vegetable ordering without middlemen.

## Features
- Farmer Dashboard with live summary metrics (Today's Sales, Pending Payouts, Active Listings)
- Quick Add Harvest form with category, minimum order quantity (MOQ), grade tag (Grade A / Grade B), and harvest cut-off time
- Incoming Orders management workflow (`PENDING` -> `ACCEPTED` -> `READY_FOR_DISPATCH` -> `COMPLETED`)
- REST APIs with validation and stock deduction on new orders

## Tech Stack
- MongoDB & Mongoose
- Express.js
- React.js (Vite + Tailwind CSS + Lucide Icons)
- Node.js

## Folder Structure
- `server/` - Express API, MongoDB config, Mongoose models, and routes
- `client/` - React frontend dashboard

## Setup & Run Instructions
1. Backend:
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm run dev
   ```
2. Frontend:
   ```bash
   cd client
   npm install
   npm run dev
   ```

## AI Development Experience (Code0)
Document 3-5 specific tasks where you used the Code0 VS Code Extension (`frigga.code0`), what you independently verified, and the final outcome:
1. Task 1: ...
2. Task 2: ...
3. Task 3: ...
