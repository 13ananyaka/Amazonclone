import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

function App() {
  const products = [
    {
      title: "Get your game on",
      image:
        "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "New home arrivals under $50",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Shop Fashion for less",
      image:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Grilling must-haves for Dads",
      image:
        "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="main-container">
      {/* NAVBAR */}
      <div className="navbar">
        <div className="nav-left">
          <div className="menu-toggle">
            <span className="menu-icon">☰</span>
            <span>All</span>
          </div>

          <div className="logo">
            <img
              src="https://pngimg.com/d/amazon_PNG11.png"
              alt="Amazon"
            />
          </div>

          <div className="location">
            <span className="small-text">Deliver to</span>
            <span className="bold-text">India</span>
          </div>
        </div>

        {/* SEARCH BAR */}
        <div className="search-bar">
          <select>
            <option>All</option>
          </select>

          <input type="text" placeholder="Search Amazon" />

          <button className="search-icon">🔍</button>
        </div>

        {/* RIGHT NAV */}
        <div className="nav-right">
          <div className="nav-item">
            <span className="small-text">Hello, sign in</span>
            <span className="bold-text">Account & Lists</span>
          </div>

          <div className="nav-item">
            <span className="small-text">Returns</span>
            <span className="bold-text">& Orders</span>
          </div>

          <div className="cart">
            🛒 <span>Cart</span>
          </div>
        </div>
      </div>

      {/* SECOND NAVBAR */}
      <div className="sub-navbar">
        <span>Today's Deals</span>
        <span>Customer Service</span>
        <span>Registry</span>
        <span>Gift Cards</span>
        <span>Sell</span>
      </div>

      {/* HERO BANNER */}
      <div className="hero-banner">
        <img
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1600&auto=format&fit=crop"
          alt="banner"
        />
      </div>

      {/* PRODUCTS */}
      <div className="products-container">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <h2>{product.title}</h2>

            <img src={product.image} alt={product.title} />

            <p className="shop-now">Shop now</p>
          </div>
        ))}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);