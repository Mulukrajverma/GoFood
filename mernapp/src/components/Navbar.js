import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// ✅ Updated MUI v5 imports
import Badge from "@mui/material/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import { useCart } from "./ContextReducer";
import Modal from "../Modal"; // Make sure Modal.js exists in the same folder
import Cart from "../screens/Cart";

export default function Navbar() {
  const [cartView, setCartView] = useState(false);
  const navigate = useNavigate();
  const items = useCart();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const loadCart = () => {
    setCartView(true);
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-success position-sticky"
      style={{
        boxShadow: "0px 10px 20px black",
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 10,
      }}
    >
      <div className="container-fluid">
        {/* Brand Logo */}
        <Link className="navbar-brand fs-1 fst-italic" to="/">
          GoFood
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          {/* LEFT Menu */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link fs-5 mx-3 active" to="/">
                Home
              </Link>
            </li>

            {localStorage.getItem("token") && (
              <li className="nav-item">
                <Link className="nav-link fs-5 mx-3 active" to="/myorder">
                  My Orders
                </Link>
              </li>
            )}
          </ul>

          {/* RIGHT Menu */}
          {!localStorage.getItem("token") ? (
            <div className="d-flex">
              <Link className="btn bg-white text-success mx-1" to="/login">
                Login
              </Link>
              <Link className="btn bg-white text-success mx-1" to="/signup">
                Signup
              </Link>
            </div>
          ) : (
            <div className="d-flex align-items-center">
              {/* Cart Button */}
              <div
                className="btn bg-white text-success mx-2"
                onClick={loadCart}
              >
                <Badge badgeContent={items.length} color="secondary">
                  <ShoppingCartIcon />
                </Badge>
                Cart
              </div>

              {/* Cart Modal */}
              {cartView && (
                <Modal onClose={() => setCartView(false)}>
                  <Cart />
                </Modal>
              )}

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="btn bg-white text-success ms-2"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
