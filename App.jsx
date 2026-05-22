import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Store, Truck, Leaf, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: <Store />,
    title: "Supermarket Fruit & Vegetable Management",
    text: "Complete operation of fresh produce sections inside supermarkets with professional display, pricing coordination, and daily stock control.",
  },
  {
    icon: <Truck />,
    title: "Daily Supply & Delivery",
    text: "Reliable sourcing, purchasing, transport, and replenishment to keep displays full and fresh throughout the day.",
  },
  {
    icon: <Leaf />,
    title: "Fresh Quality Produce",
    text: "Carefully selected fruits and vegetables with attention to freshness, country of origin, and customer satisfaction.",
  },
  {
    icon: <ShieldCheck />,
    title: "Compliance & Documentation",
    text: "Invoices, country of origin details, and product documentation maintained clearly for branch and inspection requirements.",
  },
];

function Button({ children, variant = "primary", href = "#contact" }) {
  return (
    <a className={`btn ${variant === "outline" ? "btn-outline" : "btn-primary"}`} href={href}>
      {children}
    </a>
  );
}

export default function App() {
  return (
    <main>
      <section className="hero" id="home">
        <img src="/hero.png" alt="Person selling fruits to a customer" className="hero-image" />
        <div className="hero-overlay" />

        <header className="nav">
          <div className="brand">
            <div className="logo-mark">DF</div>
            <div>
              <h1>DAR AL FARHAN</h1>
              <p>FRUITS & VEGETABLES TRADING</p>
            </div>
          </div>

          <nav className="menu">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Our Products</a>
            <a href="#contact">Contact Us</a>
          </nav>

          <a className="contact-pill" href="#contact">
            <Phone size={18} /> Contact Us
          </a>
        </header>

        <div className="hero-content">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">Freshness You Can Trust</p>
            <h2>Premium Fruits & Vegetables Trading Across UAE</h2>
            <p className="hero-description">
              Dar Al Farhan is a leading name in fresh fruits and vegetables trading, committed to quality, freshness,
              and customer satisfaction.
            </p>
            <div className="hero-actions">
              <Button href="#services">Our Products</Button>
              <Button href="#contact" variant="outline">Contact Us</Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <Leaf />
          <h3>100%</h3>
          <p className="stat-title">Freshness</p>
          <p>We ensure premium quality in every delivery.</p>
        </div>
        <div className="stat">
          <ShieldCheck />
          <h3>Quality</h3>
          <p className="stat-title">Carefully Selected</p>
          <p>Carefully sourced and selected for the best quality produce.</p>
        </div>
        <div className="stat">
          <Store />
          <h3>50+</h3>
          <p className="stat-title">Employees</p>
          <p>Dedicated team working for customer satisfaction.</p>
        </div>
        <div className="stat">
          <Truck />
          <h3>Daily</h3>
          <p className="stat-title">Supply</p>
          <p>Reliable delivery and replenishment for supermarket operations.</p>
        </div>
      </section>

      <section id="about" className="section about">
        <div>
          <p className="section-label">About Dar Al Farhan</p>
          <h2>Quality. Freshness. Reliability.</h2>
          <p>
            Dar Al Farhan Vegetables & Fruits Company specializes in operating and supplying fresh produce sections
            inside supermarkets. Our team focuses on fresh displays, reliable purchasing, proper documentation, and
            consistent daily supply to support branch performance and customer satisfaction.
          </p>
        </div>
        <div className="about-card">
          <h3>Professional Fresh Produce Operations</h3>
          <p>
            We work with discipline, quality control, and strong supplier coordination to keep fruits and vegetables
            fresh, organized, and ready for customers every day.
          </p>
        </div>
      </section>

      <section id="services" className="section services">
        <p className="section-label">What We Do</p>
        <h2>Fresh produce operations built for performance</h2>
        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Looking for a reliable fresh produce partner?</h2>
        <p>
          We are ready to support supermarket branches with strong operations, daily supply, attractive displays, and
          professional coordination.
        </p>
        <Button href="#contact" variant="outline">Contact Dar Al Farhan</Button>
      </section>

      <footer id="contact" className="footer">
        <div>
          <h2>Dar Al Farhan</h2>
          <p>Vegetables & Fruits Company</p>
        </div>

        <div className="footer-contact">
          <p><Phone size={18} /> +971 50 158 2993</p>
          <p><Mail size={18} /> info@daralfarhan.com</p>
          <p><Mail size={18} /> accounts@daralfarhan.com</p>
          <p><MapPin size={18} /> Abu Dhabi, United Arab Emirates</p>
        </div>

        <div className="copyright">
          <p>© 2026 Dar Al Farhan Vegetables & Fruits Company.</p>
          <p>All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
