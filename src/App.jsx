import React from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes
} from "react-router-dom";

import { useSelector } from "react-redux";

import "./App.css";

import AboutUs from "./AboutUs.jsx";
import Home from "./Home.jsx";
import NonVeg from "./Nonveg.jsx";
import Veg from "./Veg.jsx";
import Cart from "./Cart.jsx";

function App() {

  const cartItems = useSelector((state) => state.cart || []);

  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* Navbar */}

        <nav className="navbar">

          <div className="logo">
            🍽️ AURIVA
          </div>

          <div className="nav-links">

            <Link to="/home">Home</Link>

            <Link to="/veg">Veg Items</Link>

            <Link to="/nonveg">Non Veg</Link>

            <Link to="/aboutus">About Us</Link>

            <Link to="/cart" className="cart-link">
              🛒 Cart
              <span className="cart-count">
                {cartCount}
              </span>
            </Link>

          </div>

        </nav>

        {/* Pages */}

        <main className="page-content">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/home" element={<Home />} />

            <Route path="/veg" element={<Veg />} />

            <Route path="/nonveg" element={<NonVeg />} />

            <Route path="/aboutus" element={<AboutUs />} />

            <Route path="/cart" element={<Cart />} />

            <Route
              path="*"
              element={<h2 className="not-found">Page Not Found</h2>}
            />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;