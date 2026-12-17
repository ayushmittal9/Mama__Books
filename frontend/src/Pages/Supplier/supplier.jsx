import React, { useState } from "react";
import Navbar from "../../Components/Navbar1/Navbar";
import Footer from "../../Components/Footer/Footer";
import "./supplier.css";

const steps = [
  ["01", "Create your account", "Register with your mobile number and basic business information."],
  ["02", "List your products", "Add book and stationery details, pricing, stock, and clear images."],
  ["03", "Receive and ship orders", "Manage orders from your dashboard and deliver to customers."],
  ["04", "Get paid", "Receive secure payments directly into your registered bank account."],
];

const benefits = [
  ["₹", "Low commission", "Keep more of every sale with transparent, category-based fees."],
  ["24", "Quick order updates", "Track payments, dispatches, returns, and stock in one dashboard."],
  ["↗", "Grow beyond local", "Reach students and readers in cities across the country."],
];

function Supplier() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Navbar />
      <main className="supplier-page">
        <section className="supplier-hero">
          <div className="supplier-hero-inner">
            <div className="supplier-hero-copy">
              <span className="supplier-eyebrow">MAMA BOOKS SELLER PARTNER</span>
              <h1>Grow your book &amp; stationery business online</h1>
              <p>Join sellers from across India and bring textbooks, novels, exam guides, and everyday stationery to thousands of readers.</p>
              <a className="supplier-primary-button" href="#supplier-register">Start selling <span aria-hidden="true">→</span></a>
              <div className="supplier-trust">Free registration · No hidden fees · Seller support</div>
            </div>

            <div className="supplier-hero-visual" aria-label="Mama Books seller illustration">
              <div className="seller-card seller-card-main">
                <div className="seller-card-heading">
                  <div><span>Today's sales</span><strong>₹18,450</strong></div>
                  <div className="seller-avatar">MB</div>
                </div>
                <div className="sales-chart" aria-hidden="true">
                  {[36, 52, 43, 68, 58, 82, 96].map((height) => (
                    <span key={height} style={{ height: `${height}%` }} />
                  ))}
                </div>
                <div className="seller-card-stats">
                  <div><span>Orders</span><strong>42</strong></div>
                  <div><span>Products</span><strong>186</strong></div>
                  <div><span>Rating</span><strong>4.8</strong></div>
                </div>
              </div>
              <div className="seller-float seller-float-orders">
                <span className="float-icon">✓</span>
                <div><strong>New order</strong><small>School Combo Set</small></div>
              </div>
              <div className="seller-float seller-float-growth"><strong>+28%</strong><small>monthly growth</small></div>
            </div>
          </div>
        </section>

        <section className="supplier-numbers" aria-label="Mama Books seller community">
          <div><strong>5K+</strong><span>Registered sellers</span></div>
          <div><strong>50K+</strong><span>Products sold monthly</span></div>
          <div><strong>25+</strong><span>Cities served</span></div>
          <div><strong>4.8/5</strong><span>Seller satisfaction</span></div>
        </section>

        <section className="supplier-section">
          <div className="supplier-section-heading">
            <span className="supplier-section-kicker">START IN MINUTES</span>
            <h2>How to become a supplier</h2>
            <p>Simple steps to take your store online and start receiving orders.</p>
          </div>
          <div className="supplier-steps">
            {steps.map(([number, title, text]) => (
              <article className="supplier-step" key={number}>
                <span className="supplier-step-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="supplier-benefits-section">
          <div className="supplier-benefits-grid">
            <div className="supplier-benefits-copy">
              <span className="supplier-section-kicker">WHY SELL WITH US</span>
              <h2>Built to help local sellers succeed</h2>
              <p>Access easy tools, dependable payouts, and a growing customer base without complicated setup.</p>
              <a href="#supplier-register" className="supplier-text-link">Join the seller community <span>→</span></a>
            </div>
            <div className="supplier-benefit-list">
              {benefits.map(([icon, title, text]) => (
                <article className="supplier-benefit" key={title}>
                  <div className="supplier-benefit-icon">{icon}</div>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="supplier-register" id="supplier-register">
          <div className="supplier-register-inner">
            <div className="supplier-register-copy">
              <span className="supplier-section-kicker">JOIN MAMA BOOKS</span>
              <h2>Ready to grow your sales?</h2>
              <p>Share a few details and our seller team will help you get started.</p>
              <ul>
                <li><span>✓</span> Free seller onboarding</li>
                <li><span>✓</span> Product listing assistance</li>
                <li><span>✓</span> Dedicated support team</li>
              </ul>
            </div>

            <form className="supplier-form" onSubmit={handleSubmit}>
              {submitted ? (
                <div className="supplier-success" role="status">
                  <div>✓</div>
                  <h3>Registration received</h3>
                  <p>Our team will contact you shortly with the next steps.</p>
                  <button type="button" onClick={() => setSubmitted(false)}>Submit another response</button>
                </div>
              ) : (
                <>
                  <h3>Create seller account</h3>
                  <label>Full name<input type="text" name="name" placeholder="Enter your name" required /></label>
                  <label>Mobile number<input type="tel" name="phone" placeholder="10-digit mobile number" pattern="[0-9]{10}" required /></label>
                  <label>
                    Business type
                    <select name="business" defaultValue="" required>
                      <option value="" disabled>Select business type</option>
                      <option>Book publisher or distributor</option>
                      <option>Stationery wholesaler</option>
                      <option>Local bookstore</option>
                      <option>Individual seller</option>
                    </select>
                  </label>
                  <label>City<input type="text" name="city" placeholder="Enter your city" required /></label>
                  <button className="supplier-form-button" type="submit">Register now</button>
                  <small>By registering, you agree to our seller terms and policies.</small>
                </>
              )}
            </form>
          </div>
        </section>

        <section className="supplier-faq">
          <div className="supplier-section-heading">
            <span className="supplier-section-kicker">FREQUENTLY ASKED QUESTIONS</span>
            <h2>Seller questions, answered</h2>
          </div>
          <div className="supplier-faq-list">
            <details><summary>Who can sell on Mama Books?</summary><p>Bookstores, publishers, distributors, stationery wholesalers, and individual sellers can register.</p></details>
            <details><summary>Is supplier registration free?</summary><p>Yes. You can create a seller profile and list products without an upfront registration fee.</p></details>
            <details><summary>What do I need to get started?</summary><p>A valid mobile number, business details, identity and bank information, and clear product photos.</p></details>
            <details><summary>How do sellers receive payments?</summary><p>Payments are made to the bank account registered with your seller profile after the order cycle is complete.</p></details>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Supplier;
