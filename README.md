# CampusCart 

CampusCart is an exclusive, highly secure marketplace designed specifically for university and college campuses. It allows students to buy, sell, and negotiate items (textbooks, electronics, furniture, bicycles, etc.) safely within their verified student community.

Built with a sleek, modern **Glassmorphism UI**, CampusCart offers a premium shopping experience tailored for mobile and desktop users alike.

---

## Core Features

### 1. Secure Campus Verification
*   **Authentication:** Users securely register and log in.
*   **Exclusive Access:** The marketplace ensures items are only traded between students of the same verified campus.

### 2. Buying & Selling
*   **Post Items:** Sellers can quickly upload products with a title, description, category, condition, price, and an image. 
*   **Item Management:** Sellers have full control to edit, delete, or "Mark as Sold" their listings.

### 3. Advanced Discovery & Browsing (Version 2.0)
*   **Dynamic Filtering:** Buyers can narrow down items using a slide-out filter menu (Price Min/Max, Category, Condition).
*   **Smart Sorting:** Sort results by "Newest", "Price: Low to High", or "Price: High to Low".
*   **Responsive Grid:** The product grids auto-adjust perfectly from large desktop monitors down to mobile phone screens.

### 4. Personal Wishlists
*   **One-Click Save:** See something you like? Click the icon floating on the product card to save it instantly.
*   **Dedicated Dashboard:** Access your saved items at any time through the "Wishlist" link in the navigation menu.

### 5. In-App Messaging & Negotiation
*   **Direct Chat:** No need to share personal phone numbers. Buyers can initiate a chat with sellers directly from the item page.
*   **Smart Inbox:** The Inbox intelligently tracks all active conversations and organizes them by the item being discussed.

### 6. Modern Aesthetics
*   **Dark/Light Mode:** A custom-built, animated pill-toggle allows users to seamlessly switch between beautiful light and dark color schemes.
*   **Glassmorphism UI:** Soft shadows, blurred backgrounds, and sleek gradients provide a stunning Web 3.0-era interface.

---

##  How It Works (The Tech Stack)

**Frontend (Client)**
*   Built using **React** (Vite) and Javascript.
*   Styling is completely custom CSS utilizing CSS Variables for seamless theming (no bulky UI frameworks).
*   Routing handled via `react-router-dom`.

**Backend (Server)**
*   Powered by **Node.js** and **Express**.
*   Database handled by **SQLite** (`database.sqlite`) for lightweight, robust relational data storage.
*   Security features **bcrypt** for password hashing and **JWT** (JSON Web Tokens) for maintaining secure user sessions.

## Running the Project Locally

### 1. Start the Backend
Navigate to the `backend` folder and start the server:
```bash
cd backend
npm install
npm start
# The server will run on http://localhost:5000
```

### 2. Start the Frontend
In a new terminal window, navigate to the `frontend` folder and run Vite:
```bash
cd frontend
npm install
npm run dev
# The app will be available at http://localhost:5173
```
