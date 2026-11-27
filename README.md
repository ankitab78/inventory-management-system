# ◈ Nexora — Inventory Management System

A modern, responsive inventory management dashboard built with **React** and **Vite**. Nexora helps users explore and manage product inventory, monitor stock levels, record stock movements, and view inventory reports through a clean dashboard experience.

> **Portfolio project:** This application currently uses demo/mock authentication and browser-based data storage. It is built as a showcase project and is not intended for production use with sensitive business data.

---

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Products
![Products](screenshots/product.png)

### Stock Movements
![Stock Movements](screenshots/stock.png)

### Login
![Login](screenshots/login.png)

## ✨ Features

- **Dashboard overview** — key inventory metrics, category overview, low-stock information, quick actions, and recent stock activity.
- **Product management** — browse products, search, filter, sort, and export product data as CSV.
- **Stock tracking** — record stock-in and stock-out movements with quantities and reasons.
- **Movement history** — review recent stock transactions and stock changes.
- **Inventory reports** — view inventory reporting information.
- **Authentication UI** — demo login and signup flows with protected areas.
- **Responsive interface** — designed to work across desktop and smaller screens.
- **Lightweight frontend setup** — built using React and Vite.

---

## 🧰 Tech Stack

- **Frontend:** React, JavaScript
- **Build tool:** Vite
- **Routing:** React Router
- **Styling:** CSS
- **Data & demo auth:** Browser localStorage / mock data

---

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/ankitab78/inventory-management-system.git
cd inventory-management-system
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

---

## 🔐 Demo Login

The project includes demo credentials for testing the mock authentication flow:

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin123` |
| Manager | `manager` | `manager123` |

You can also create a demo account using the Signup page.

> Authentication is simulated on the client side. Do not use real passwords or sensitive information.

---

## 📂 Project Structure

```text
src/
├── components/       # Reusable UI components
├── context/          # Authentication and inventory state
├── data/             # Mock products and demo users
├── pages/             # Dashboard, products, reports, auth, etc.
├── utils/             # Utility functions and validation
├── App.jsx            # Application routes and providers
├── App.css            # Application styles
└── index.css          # Global styles
```

---

## 🗺️ Key Pages

- **Dashboard** — inventory metrics and recent stock activity.
- **Products** — product listing, search, filters, sorting and CSV export.
- **Add Product** — protected product creation/editing flow.
- **Stock Movements** — record and review inventory changes.
- **Reports** — inventory reporting view.
- **Login / Signup** — demo authentication screens.

---

## 👩‍💻 About the Project

Nexora was developed as a frontend portfolio project to demonstrate practical React development, reusable components, UI state management, routing, form handling, inventory workflows, and responsive design.

---

## 📄 License

This project is available for learning and portfolio demonstration. If you reuse or adapt it, please provide appropriate attribution to the original repository.
