# FarmDirect 🌾

FarmDirect is a full-stack MERN web application that connects farmers directly with restaurants for bulk vegetable ordering without middlemen. Farmers can list their daily harvest with pricing and stock details, while restaurants can browse available produce and place bulk orders.

---

## Features

- **User Authentication:** Register and login functionality with role-based access (Farmer / Restaurant).
- **Farmer Dashboard:**
  - Add new harvest listings (vegetable name, category, available stock, minimum order quantity, rate per kg, grade, and harvest cut-off time).
  - View and manage active harvest listings on the Overview dashboard.
  - Delete listings when out of stock.
  - View and update incoming restaurant order statuses.
- **Restaurant Flow:**
  - Browse available fresh produce listed by farmers.
  - Place bulk orders respecting minimum order quantity (`minOrderKg`) and available stock (`stockKg`).
- **Basic Validations & Error Handling:** Handles missing fields, invalid login credentials (`400`/`401`), and API errors with clear responses.

---

## Technologies Used

- **Frontend:** React.js, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (local instance via Mongoose)
- **Tools:** VS Code, Git, GitHub, Code0 (CodeZero VS Code Extension)

---

## Application Architecture

```text
farmdirect/
├── client/          # React frontend (UI, forms, dashboards)
│   └── src/
│       └── components/
│           └── QuickAddHarvest.jsx
├── server/          # Node.js + Express backend (APIs, auth, DB models)
│   ├── routes/
│   ├── models/
│   └── server.js
├── .gitignore
└── README.md

---
## Screenshots

### Farmer Dashboard (Overview)
![Farmer Dashboard](./screenshots/farmer-dashboard.png)

### Restaurant Orders
![Restaurant Orders](./screenshots/restaurant-orders.png)

### Code0 VS Code Extension Usage
![Code0 Chat](./screenshots/code0-chat.png)