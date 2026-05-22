import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const cards = [
  {
    title: "Get your game on",
    feature: true,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80",
    label: "Shop gaming"
  },
  {
    title: "New home arrivals under $50",
    items: [
      ["Kitchen & Dining", "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=500&q=80"],
      ["Home Improvement", "https://images.unsplash.com/photo-1597858520171-563a8e8b9925?auto=format&fit=crop&w=500&q=80"],
      ["Decor", "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=500&q=80"],
      ["Bedding", "https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=500&q=80"]
    ]
  },
  {
    title: "Shop Fashion for less",
    items: [
      ["Jeans under $50", "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"],
      ["Tops under $25", "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=500&q=80"],
      ["Dresses", "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=500&q=80"],
      ["Shoes", "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80"]
    ]
  },
  {
    title: "Grilling must-haves for Dads",
    items: [
      ["Grilling pans", "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=500&q=80"],
      ["Aprons", "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=500&q=80"],
      ["Tool sets", "https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?auto=format&fit=crop&w=500&q=80"],
      ["Gloves", "https://images.unsplash.com/photo-1608500218890-c4f1225c722c?auto=format&fit=crop&w=500&q=80"]
    ]
  },
  {
    title: "Refresh your space",
    items: [
      ["Lighting", "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=500&q=80"],
      ["Chairs", "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=500&q=80"],
      ["Storage", "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=500&q=80"],
      ["Plants", "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=500&q=80"]
    ]
  },
  {
    title: "Tech deals picked for you",
    items: [
      ["Headphones", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"],
      ["Keyboards", "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80"],
      ["Speakers", "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=500&q=80"],
      ["Cameras", "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&w=500&q=80"]
    ]
  },
  {
    title: "Summer essentials",
    items: [
      ["Sunglasses", "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80"],
      ["Drinkware", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80"],
      ["Backpacks", "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80"],
      ["Sandals", "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=500&q=80"]
    ]
  },
  {
    title: "Beauty and personal care",
    items: [
      ["Skin care", "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80"],
      ["Fragrance", "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=500&q=80"],
      ["Hair tools", "https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=500&q=80"],
      ["Wellness", "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=500&q=80"]
    ]
  }
];

function Header() {
  return (
    <header>
      <div className="topbar">
        <a className="brand" href="#" aria-label="Amazon home">
          <span>amazon</span>
          <i />
        </a>
        <button className="deliver">
          <span className="pin">⌖</span>
          <span>
            <small>Deliver to</small>
            <strong>India</strong>
          </span>
        </button>
        <form className="search">
          <select aria-label="Category">
            <option>All</option>
            <option>Deals</option>
            <option>Electronics</option>
          </select>
          <input aria-label="Search Amazon" placeholder="Search Amazon" />
          <button aria-label="Search" type="submit">⌕</button>
        </form>
        <button className="lang"><span className="flag" /> EN</button>
        <button className="navItem"><small>Hello, sign in</small><strong>Account & Lists</strong></button>
        <button className="navItem"><small>Returns</small><strong>& Orders</strong></button>
        <button className="cart"><span>0</span>🛒<strong>Cart</strong></button>
      </div>
      <nav className="subnav">
        <a href="#"><span className="hamburger">☰</span> All</a>
        <a href="#">Today's Deals</a>
        <a href="#">Gift Cards</a>
        <a href="#">Sell</a>
        <a href="#">Registry</a>
        <a href="#">Prime Video</a>
        <a href="#">Customer Service</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <button className="arrow left" aria-label="Previous deal">‹</button>
      <div className="heroText">
        <p>Father's Day deals</p>
        <h1>Save on gifts<br />for Dad</h1>
      </div>
      <div className="heroObjects" aria-hidden="true">
        <div className="gift">🎁</div>
        <div className="hat" />
        <div className="phones">🎧</div>
        <div className="watch">⌚</div>
        <div className="shirt" />
        <div className="cup" />
      </div>
      <button className="arrow right" aria-label="Next deal">›</button>
      <div className="notice">
        You are on amazon.com. You can also shop on Amazon India for millions of products with fast local delivery.
        <a href="#"> Click here to go to amazon.in</a>
      </div>
    </section>
  );
}

function ProductCard({ card }) {
  if (card.feature) {
    return (
      <article className="card">
        <h2>{card.title}</h2>
        <img className="featureImage" src={card.image} alt={card.label} />
        <a href="#">{card.label}</a>
      </article>
    );
  }

  return (
    <article className="card">
      <h2>{card.title}</h2>
      <div className="tileGrid">
        {card.items.map(([label, image]) => (
          <a className="tile" href="#" key={label}>
            <img src={image} alt={label} />
            <span>{label}</span>
          </a>
        ))}
      </div>
      <a href="#">See more</a>
    </article>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section className="cards" aria-label="Shopping categories">
          {cards.map((card) => (
            <ProductCard card={card} key={card.title} />
          ))}
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
