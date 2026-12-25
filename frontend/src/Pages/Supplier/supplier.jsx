
import React, { useState } from "react";
import axios from "axios";

import Navbar from "../../Components/Navbar1/Navbar";
import Footer from "../../Components/Footer/Footer";
import "./supplier.css";

function Supplier() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [supplierData, setSupplierData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    password: "",
  });

  const steps = [
    {
      number: "01",
      title: "Register",
      description: "Create your supplier account with your basic details.",
    },
    {
      number: "02",
      title: "Get Verified",
      description: "Our team will review your supplier information.",
    },
    {
      number: "03",
      title: "Start Selling",
      description: "Connect with customers and grow your business.",
    },
  ];

  const benefits = [
    {
      title: "Reach More Customers",
      description:
        "Connect with customers looking for books, stationery and educational products.",
    },
    {
      title: "Grow Your Business",
      description:
        "Expand your business by reaching a wider customer base.",
    },
    {
      title: "Simple Management",
      description:
        "Manage your supplier account and product information in one place.",
    },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSupplierData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/users/supplier-signup",
        supplierData
      );

      console.log("Supplier registered:", response.data);

      setSubmitted(true);

      setSupplierData({
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        postalCode: "",
        password: "",
      });
    } catch (err) {
      console.error("Supplier registration error:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Registration failed. Please check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="supplier-page">
        {/* Hero Section */}
        <section className="supplier-hero">
          <div className="supplier-hero-content">
            <h1>Become a Mama Books Supplier</h1>

            <p>
              Partner with Mama Books and grow your business by connecting
              with customers looking for books, notebooks and stationery.
            </p>

            <a href="#supplier-registration" className="supplier-btn">
              Become a Supplier
            </a>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="supplier-benefits">
          <h2>Why Partner With Mama Books?</h2>

          <div className="benefits-container">
            {benefits.map((benefit, index) => (
              <div className="benefit-card" key={index}>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Steps Section */}
        <section className="supplier-steps">
          <h2>How It Works</h2>

          <div className="steps-container">
            {steps.map((step) => (
              <div className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Registration Section */}
        <section
          className="supplier-registration"
          id="supplier-registration"
        >
          <div className="registration-content">
            <h2>Supplier Registration</h2>

            <p>
              Fill in your details to register as a Mama Books supplier.
            </p>

            {submitted ? (
              <div className="success-message">
                <h3>Registration Successful!</h3>
                <p>
                  Your supplier account has been created successfully.
                  Our team will contact you soon.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                >
                  Register Another Supplier
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={supplierData.firstName}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={supplierData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={supplierData.username}
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={supplierData.email}
                  onChange={handleChange}
                  required
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile Number"
                  value={supplierData.phone}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="address"
                  placeholder="Business Address"
                  value={supplierData.address}
                  onChange={handleChange}
                  required
                />

                <div className="form-row">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={supplierData.city}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Postal Code"
                    value={supplierData.postalCode}
                    onChange={handleChange}
                    required
                  />
                </div>

                <input
                  type="password"
                  name="password"
                  placeholder="Create Password"
                  value={supplierData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />

                {error && (
                  <p className="error-message">{String(error)}</p>
                )}

                <button type="submit" disabled={loading}>
                  {loading ? "Registering..." : "Register as Supplier"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Supplier;
