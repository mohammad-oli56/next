# Next.js 15 Product Management App

A simple Next.js 15 application with public and protected pages using **NextAuth.js** for authentication. Users can view a landing page, explore products, and add new products after logging in.

---

## Table of Contents

- [Features](#features)  
- [Technologies](#technologies)  
- [Getting Started](#getting-started)  
- [Project Structure](#project-structure)  
- [Authentication](#authentication)  
- [API / Backend](#api--backend)  
- [Optional Enhancements](#optional-enhancements)  

---

## Features

### 1. Landing Page (`/`)
- Includes **Navbar**, **Hero**, **Product Highlights**, **Footer**  
- Navigation to **Login** and **Products** pages  
- Publicly accessible (no authentication required)

### 2. Login (`/login`)
- Implemented using **NextAuth.js**  
- Supports social login (e.g., Google) or credential login  
- Redirects to `/products` after successful login

### 3. Product List Page (`/products`)
- Publicly accessible  
- Fetches a list of products from a mock backend or JSON file  
- Each product displays:
  - Name
  - Description
  - Price
  - Details button linking to product details

### 4. Product Details Page (`/products/[id]`)
- Displays full details of a single product  
- Publicly accessible

### 5. Protected Page: Add Product (`/dashboard/add-product`)
- Only accessible to authenticated users  
- Form to add a new product  
- Stores product data in a database  
- Redirects unauthenticated users to `/login`

---

## Technologies

- **Next.js 15** (App Router)  
- **NextAuth.js** for authentication  
- **Route Handlers** (`/api`) for backend or Express.js for product management  
- Optional: Tailwind CSS, Toast notifications, Dark/Light theme

---

## Getting Started

1. **Clone the repository**
```bash
git clone https://github.com/your-username/nextjs-product-app.git
cd nextjs-product-app
