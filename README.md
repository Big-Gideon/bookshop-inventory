# CHAPTERS - Bookshop Inventory Management System

## Project Details
- **Project Title:** Inventory Management System
- **Student Name:** ANDEM GIDEON OKON
- **Matric Number:** 24/CSC/028
- **Assigned Inventory Type:** Bookshop

## Description
Chapters is a full-stack Inventory Management System designed specifically for a bookstore or library. It allows administrators to securely manage products (books), track inventory levels, organize items by categories (such as Fiction, Non-Fiction, Sci-Fi), and manage supplier/publisher information. The application features a modern, premium, dark-themed UI with a forest green color scheme that reflects the aesthetic of a classic library.

The backend is built with Node.js and Express, connected to a MySQL database, providing a robust RESTful API. The frontend is built using Vanilla JavaScript, HTML5, CSS3, and Bootstrap 5 for a responsive layout.

## Technologies Used
**Backend:**
- Node.js
- Express.js
- MySQL (using `mysql2` pool)
- JWT (JSON Web Tokens) for Authentication
- Bcrypt for Password Hashing
- dotenv for Environment Variables
- CORS

**Frontend:**
- HTML5
- CSS3 (Custom Dark Theme & Glassmorphism)
- Bootstrap 5 (Layout & Modals)
- Vanilla JavaScript (DOM manipulation and Fetch API)

## Core Features
- **User Authentication:** Secure Registration and Login with password hashing and JWT sessions. Protected routes ensure only authenticated users can access the dashboard.
- **Dashboard Overview:** Quick statistics on total products, categories, suppliers, and a low-stock alert system.
- **Product Management (CRUD):** Add, view, edit, and delete books. Includes ISBN/SKU tracking and pricing.
- **Category Management (CRUD):** Organize products into various genres (e.g., Fiction, Mystery).
- **Supplier Management (CRUD):** Keep track of publisher contact details.
- **Stock Management:** Dedicated interface to update and monitor inventory levels for all books.
- **Search & Filtering:** Dynamic client-side searching on data tables.
- **Validation:** Both client-side (HTML5 required attributes) and server-side validation.
- **Responsive Design:** Mobile-friendly dashboard layout utilizing Bootstrap grid.

## Database Setup
The application is designed to automatically initialize its own database tables on startup.

1. Ensure you have a MySQL server running locally.
2. Create an empty database in MySQL named `bookshop_inventory` (or your preferred name):
   ```sql
   CREATE DATABASE bookshop_inventory;
   ```
3. Update the `.env` file in the root directory with your MySQL credentials (see Installation Steps below).
4. When you start the Node server for the first time, the `Users`, `Categories`, `Suppliers`, `Products`, and `Inventory` tables will be automatically created.

## Installation Steps
1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-link>
   cd bookshop-inventory
   ```

2. **Install Backend Dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   - Locate the `.env` file in the root directory.
   - Update the database credentials to match your local MySQL setup:
     ```env
     PORT=3000
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_password
     DB_NAME=bookshop_inventory
     DB_PORT=3306
     JWT_SECRET=your_super_secret_jwt_key_here
     ```

4. **Start the Server:**
   - For development (using nodemon):
     ```bash
     npm run dev
     ```
   - For production:
     ```bash
     npm start
     ```
   - The server will run on `http://localhost:3000`.

5. **Access the Application:**
   - Open your web browser and navigate to the frontend directory, or open `frontend/index.html` directly in your browser.

## Login Credentials
You can either register a new account, or you can run the seed script to populate the database with dummy data and a default admin user.

To seed the database, run:
```bash
node backend/seed.js
```
Then log in with:
- **Email:** `admin@chapters.com`
- **Password:** `password123`

## Folder Structure
```text
/
├── backend/
│   ├── config/          # Database configuration (db.js)
│   ├── controllers/     # API request handlers (auth, categories, etc.)
│   ├── middlewares/     # JWT Authentication middleware
│   ├── models/          # Database queries and table schemas
│   ├── routes/          # Express route definitions
│   ├── seed.js          # Database seed script
│   └── server.js        # Main application entry point
├── frontend/
│   ├── css/             # Custom stylesheets (style.css)
│   ├── js/              # Vanilla JS logic (auth, dashboard, products, etc.)
│   ├── pages/           # Dashboard and CRUD HTML views
│   └── index.html       # Login and Registration entry point
├── .env                 # Environment variables configuration
├── .gitignore           # Git ignore rules
├── package.json         # Node.js dependencies and scripts
└── README.md            # Project documentation
```
