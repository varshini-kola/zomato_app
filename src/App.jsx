
import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import AboutUs from "./AboutUs.jsx";
import Home from "./Home.jsx";
import Nonveg from "./Nonveg.jsx";
import Veg from "./Veg.jsx";
import Cart from "./Cart.jsx";

function App() {
  const cartItems = useSelector((state) => state.cart || []);

  const navStyle = {
    width: "100%",
    minHeight: "80px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 30px",
    backgroundColor: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    boxSizing: "border-box"
  };

  const linksStyle = {
    display: "flex",
    alignItems: "center",
    gap: "25px",
    flexWrap: "wrap"
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#333",
    fontSize: "16px",
    fontWeight: "600",
    whiteSpace: "nowrap"
  };

  return (
    <BrowserRouter>

      <nav style={navStyle}>

        <h1 style={{
          color: "#f56b0a",
          fontSize: "28px",
          margin: 0
        }}>
          🍽️ AURIVA
        </h1>

        <div style={linksStyle}>

          <Link style={linkStyle} to="/home">
             Home
          </Link>

          <Link style={linkStyle} to="/veg">
             Veg Items
          </Link>

          <Link style={linkStyle} to="/nonveg">
             Non Veg
          </Link>

          <Link style={linkStyle} to="/aboutus">
            About Us
          </Link>

          <Link style={linkStyle} to="/cart">
            🛒 Cart ({cartItems.length})
          </Link>

        </div>

      </nav>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/cart" element={<Cart />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
