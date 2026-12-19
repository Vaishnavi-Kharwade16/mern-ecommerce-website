<!-- # 🛒 E-Commerce Website

A modern full-stack E-Commerce web application built using the MERN stack. The application provides a seamless shopping experience with secure authentication, role-based admin access, product management, cart functionality, wishlist, and order management.

---

## Live Demo

### Frontend
https://ecom-site-r9xi.vercel.app

### Backend API
https://ecom-site-4.onrender.com



## 🚀 Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Context API

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Bcrypt.js

### Tools
- Git & GitHub
- VS Code
- Postman
- MongoDB Atlas

---

# ✨ Features

## User Features

- User Registration & Login
- JWT Authentication
- Browse Products
- Search & Filter Products
- Add to Cart
- Update Cart Quantity
- Remove from Cart
- Wishlist / Favorites
- Place Orders
- View Order History
- Responsive UI

---

## Admin Features

- Secure Admin Login
- Add Products
- Update Products
- Delete Products
- View All Users
- Update User Roles
- Delete Users
- Protected Admin Routes

---

# 📂 Project Structure

```
ecom-site
│
├── src
│   ├── assets
│   ├── components
│   ├── context
│   ├── pages
│   ├── App.jsx
│   └── main.jsx
│
├── server
│   ├── config
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── data
│   ├── .env
│   ├── package.json
│   ├── seed.js
│   └── server.js
│
├── package.json
├── vite.config.js
└── README.md
```

---

# 📦 Installation

## 1. Clone Repository

```bash
git clone https://github.com/Vansh078/ecom-site.git
cd ecom-site
```

---

## 2. Install Frontend Dependencies

```bash
npm install
```

---

## 3. Install Backend Dependencies

```bash
cd server
npm install
```

---

# ⚙️ Environment Variables

Create a **server/.env** file

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

DB_NAME=ecom-site

JWT_SECRET=your_secret_key
```

---

If needed, create a **.env** file in the frontend root.

```env
VITE_API_URL=`${import.meta.env.VITE_API_URL}`
```

---

# ▶️ Running the Project

### Start Backend

```bash
cd server
npm run dev
```

Runs on

```
http://localhost:5000
```

---

### Start Frontend

```bash
npm run dev
```

Runs on

```
http://localhost:5173
```

---

# 🌱 Seed Database

To insert sample products and create the default admin account:

```bash
cd server
node seed.js
```


```

---

# 🔐 Authentication

The application uses:

- JWT Authentication
- Password Hashing using Bcrypt
- Protected Routes
- Role-Based Authorization (Admin/User)

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint |
|----------|------------------------|
| POST | /api/auth/signup |
| POST | /api/auth/signin |

---

## Products

| Method | Endpoint |
|----------|--------------------------|
| GET | /api/products |
| GET | /api/products/:id |
| POST | /api/products |
| PUT | /api/products/:id |
| DELETE | /api/products/:id |

---

## Users (Admin)

| Method | Endpoint |
|----------|-----------------------|
| GET | /api/users |
| PUT | /api/users/:id |
| DELETE | /api/users/:id |

---

## Orders

| Method | Endpoint |
|----------|------------------------------|
| POST | /api/orders |
| GET | /api/orders/my-orders |
| GET | /api/orders/:id |

---



---

# 🚀 Deployment

| Service | Status |
|----------|---------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

---

# 🔮 Future Improvements

- Razorpay / Stripe Payment Integration
- Product Reviews
- Product Ratings
- Image Upload using Cloudinary
- Pagination
- Coupons & Discounts
- Sales Dashboard
- Email Notifications
- Order Tracking

---

---

# 📄 License

This project is licensed under the MIT License.

---

# ⭐ Support

If you found this project helpful, please consider giving it a ⭐ on GitHub. -->


# 🛒 MERN E-Commerce Website

A modern, full-stack E-Commerce web application built using the **MERN stack**. It provides a seamless shopping experience with secure authentication, role-based admin access, product management, shopping cart, wishlist, and order management.

## 🌐 Live Demo

**Frontend:** [Visit E-Commerce Website](https://mern-ecommerce-website-liard.vercel.app)

**Backend API:** [Visit Backend](https://mern-ecommerce-website-1-dfnq.onrender.com/)

**GitHub Repository:** [View Source Code](https://github.com/Vaishnavi-Kharwade16/mern-ecommerce-website)

## 🚀 Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Context API

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Bcrypt.js

### Tools & Platforms
- Git & GitHub
- VS Code
- Postman
- MongoDB Atlas
- Render
- Vercel

## ✨ Features

### 👤 User Features
- User Registration and Login
- JWT-based Authentication
- Browse Products
- Search and Filter Products
- Add Products to Cart
- Update Cart Quantity
- Remove Products from Cart
- Wishlist / Favorites
- Place Orders
- View Order History
- Responsive User Interface

### 🔐 Admin Features
- Secure Admin Login
- Add New Products
- Update Product Details
- Delete Products
- View All Registered Users
- Update User Roles
- Delete Users
- Protected Admin Routes
- Role-Based Access Control

## 📂 Project Structure

```text
mern-ecommerce-website/
│
├── public/
│   └── images/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── api.js
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── data/
│   ├── .env
│   ├── package.json
│   ├── seed.js
│   ├── server.js
│   └── updateProductImages.js
│
├── .env
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Vaishnavi-Kharwade16/mern-ecommerce-website.git

cd mern-ecommerce-website
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

## 🔑 Environment Variables

### Backend Configuration

Create a `server/.env` file:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

DB_NAME=your_database_name

JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own credentials.

### Frontend Configuration

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:5000
```

For production, the frontend uses the deployed backend URL through Vercel environment variables.

**Important:** Never commit `.env` files or expose your database credentials and JWT secret.

## ▶️ Running the Project Locally

### Start the Backend

Open a terminal:

```bash
cd server
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### Start the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🌱 Database Seeding

To insert sample products and create the default admin account, run:

```bash
cd server
node seed.js
```

**Warning:** The seed script deletes existing products before inserting sample products. Run it only when you intentionally want to reset the product data.

## 🔐 Authentication and Authorization

The application uses:

- JWT (JSON Web Token) Authentication
- Password Hashing using Bcrypt.js
- Protected Routes
- Role-Based Authorization
- Separate Admin and User Access

## 📡 API Endpoints

### Authentication

| Method | Endpoint |
|---|---|
| POST | `/api/auth/signup` |
| POST | `/api/auth/signin` |

### Products

| Method | Endpoint |
|---|---|
| GET | `/api/products` |
| GET | `/api/products/:id` |
| POST | `/api/products` |
| PUT | `/api/products/:id` |
| DELETE | `/api/products/:id` |

### Users (Admin)

| Method | Endpoint |
|---|---|
| GET | `/api/users` |
| PUT | `/api/users/:id` |
| DELETE | `/api/users/:id` |

### Orders

| Method | Endpoint |
|---|---|
| POST | `/api/orders` |
| GET | `/api/orders/my-orders` |
| GET | `/api/orders/:id` |

## 🚀 Deployment

The application is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

### Deployment Highlights
- Deployed the React frontend on Vercel.
- Hosted the Express backend on Render.
- Connected the backend to MongoDB Atlas.
- Configured environment variables for production.
- Updated product image paths for production hosting.
- Verified that products and product images load on the live website.

## 🔮 Future Improvements

- Online Payment Integration using Razorpay or Stripe
- Product Reviews and Ratings
- Image Upload using Cloudinary
- Product Pagination
- Coupons and Discounts
- Sales Dashboard
- Email Notifications
- Order Tracking

## 📄 License

This project is licensed under the MIT License.

## ⭐ Support

If you find this project helpful, please consider giving it a ⭐ on GitHub!