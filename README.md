# Furniture Store – Product Management Frontend

A application that allows customers to browse products, search, add items to a cart, and manage quantities, while administrators can perform complete product CRUD operations through a protected management interface.

---

## Overview

The Furniture Store Product Management application demonstrates the implementation of a frontend architecture using **Vue 3**, **Pinia**, **Vue Router**, and **Vuetify**.

The application provides two different user experiences:

- **Customers** can browse products, search items, manage their shopping cart, and view the total purchase amount.
- **Administrators** can securely manage the product inventory by creating, editing, and deleting products.

---

# Features

## Authentication

- User Registration
- User Login
- Session persistence using Local Storage
- Logout functionality
- Route protection for authenticated pages

---

## Customer Features

- Browse available furniture products
- Search products by name
- Add products to cart
- Increase or decrease cart quantity
- Remove products from cart
- Automatic cart total calculation
- Persistent login using Local Storage
- Out-of-stock products are visually disabled
- Toast notifications for user actions

---

## Admin Features

- Protected Admin Dashboard
- Add new products
- Edit existing products
- Delete products
- Manage stock availability
- View updated inventory instantly

---

# Tech Stack

| Technology | Purpose |
|------------|---------|
| Vue 3 | Frontend Framework |
| Vite | Development Server & Build Tool |
| Vue Router | Routing & Navigation |
| Pinia | State Management |
| Vuetify | UI Component Framework |
| Axios | HTTP Client |
| JSON Server | Mock REST API |
| Vue Toastification | Notifications |
| VueUse | Utility Functions (Throttle/Debounce) |
| Local Storage | Session Persistence |

---

# Project Structure

```
src/
│
├── assets/
│
├── components/
│   ├── DisplayProduct.vue
│   └── ...
│
├── plugins/
│
├── router/
│   └── index.js
│
├── services/
│   └── api.js
│
├── stores/
│   ├── products.js
│   ├── cart.js
│   └── login.js
│
├── views/
│   ├── ProductsPage.vue
│   ├── LoginPage.vue
│   ├── CartPage.vue
│   └── ManageProducts.vue
│
├── App.vue
└── main.js

db.json
```

---

# Application Flow

## 1. Application Startup

- Vue application is initialized.
- Pinia is registered.
- Vue Router is configured.
- Vuetify UI framework is loaded.
- Toastification plugin is installed.

---

## 2. Product Loading

When the application starts:

- Products are fetched from the backend(db.json).
- Product cards are rendered.
- Search functionality becomes available.

---

## 3. User Authentication

A user can:

- Register
- Login
- Logout

After successful login:

- User information is stored in Local Storage.
- User session is restored after page refresh.
- Cart is automatically loaded.

---

## 4. Shopping Cart

When a customer adds a product:

- Product is added to their cart.
- Existing quantity is updated if already present.
- Product stock decreases.
- Updated data is saved to JSON Server.

Customers can also:

- Increase quantity
- Decrease quantity
- Remove items
- View cart total

---

## 5. Product Management

Admin users can:

- Add new products
- Update product details
- Delete products
- Manage inventory stock

Changes are immediately reflected throughout the application.

---

# State Management

The application uses **Pinia** for centralized state management.

## Login Store

Responsible for:

- Register User
- Login
- Logout
- Fetch Users
- Persist Session

---

## Product Store

Responsible for:

- Fetch Products
- Add Product
- Edit Product
- Delete Product
- Update Product Stock

---

## Cart Store

Responsible for:

- Load User Cart
- Create Cart
- Add Items
- Remove Items
- Update Quantities
- Calculate Total Price
- Synchronize Product Stock

---

# Route Protection

The application protects routes using Vue Router Guards.

| Route | Access |
|--------|--------|
| `/` | Public |
| `/login` | Public |
| `/cart` | Logged-in Users |
| `/manageproducts` | Admin Only |

---

# User Interface

The application is built using **Vuetify** components including:

- Cards
- Buttons
- Dialogs
- App Bars
- Chips
- Forms
- Text Fields
- Icons

---

# API

Axios is configured through a centralized API service.

Endpoints:

```
GET    /products
POST   /products
PUT    /products/:id
DELETE /products/:id

GET    /users
POST   /users

GET    /cart
PUT    /cart/:id
POST   /cart
```

---

# Database

The application uses **JSON Server** as a fake REST backend.

Collections include:

```
products
users
cart
```

---

# Reusable Components

## DisplayProduct.vue

A reusable product card component used throughout the application.

Displays:

- Product Image
- Name
- Description
- Price
- Stock
- Add to Cart Button
- Edit/Delete Buttons (Admin)

---

# Concepts Implemented

- Vue 3 Composition API
- Reactive State Management (Pinia)
- Component Reusability
- Route Guards
- CRUD Operations
- REST API Integration
- Axios Service Layer
- Local Storage
- User Authentication
- Dialog Forms
- Search Functionality
- Throttling & Debouncing
- Conditional Rendering
- Event Emission
- Props & Emits
- Toast Notifications

---

