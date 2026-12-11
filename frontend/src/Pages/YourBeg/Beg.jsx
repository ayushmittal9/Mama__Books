
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../Components/Navbar1/Navbar';
import Footer from '../../Components/Footer/Footer';
import './Beg.css';

const API_URL = "http://localhost:8080/api/products";

function Beg() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getUserId = () => {
    const storedUserId = localStorage.getItem("userId");
    const loggedUserString = localStorage.getItem("loggedInUser");

    let currentUser = null;

    if (loggedUserString) {
      try {
        currentUser = JSON.parse(loggedUserString);
      } catch (err) {
        console.error("Error parsing loggedInUser:", err);
      }
    }

    const userId =
      storedUserId ||
      (currentUser ? currentUser.id || currentUser.userId : null);

    return { userId, currentUser };
  };

  // Fetch products from database and match with cart IDs
  useEffect(() => {
    const fetchCartProducts = async () => {
      const { userId, currentUser } = getUserId();

      setUser(currentUser);

      if (!userId) {
        setLoading(false);
        return;
      }

      const begKey = `beg_${userId}`;

      try {
        const begIds = JSON.parse(localStorage.getItem(begKey)) || [];

        // Fetch all products from Spring Boot database
        const response = await axios.get(API_URL);
        const databaseProducts = response.data;

        // Match cart IDs with database products
        const matchedProducts = databaseProducts.filter(product =>
          begIds.some(id => String(id) === String(product.id))
        );

        const initialQtys = {};

        matchedProducts.forEach(product => {
          initialQtys[String(product.id)] = 1;
        });

        setCartItems(matchedProducts);
        setQuantities(initialQtys);

      } catch (error) {
        console.error("Error fetching cart products:", error);
        alert("Unable to load cart products. Please check backend connection.");
        setCartItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCartProducts();
  }, []);

  // Update product quantity
  const updateQuantity = (id, delta) => {
    const strId = String(id);

    setQuantities(prev => {
      const current = prev[strId] || 1;
      const updated = Math.max(1, current + delta);

      return {
        ...prev,
        [strId]: updated
      };
    });
  };

  // Remove product from cart
  const removeItem = (id) => {
    const { userId } = getUserId();

    if (!userId) return;

    const strId = String(id);
    const begKey = `beg_${userId}`;

    let begIds = JSON.parse(localStorage.getItem(begKey)) || [];

    begIds = begIds.filter(item => String(item) !== strId);

    localStorage.setItem(begKey, JSON.stringify(begIds));

    setCartItems(prev =>
      prev.filter(item => String(item.id) !== strId)
    );

    setQuantities(prev => {
      const updated = { ...prev };
      delete updated[strId];
      return updated;
    });
  };

  // Calculate total amount
  const calculateTotal = () => {
    return cartItems.reduce((acc, item) => {
      const qty = quantities[String(item.id)] || 1;
      const mrp = Number(item.price) || 0;
      const offerPrice = Math.round((mrp * 0.85) * 100) / 100;

      return acc + offerPrice * qty;
    }, 0);
  };

  // Checkout
  const handleCheckout = () => {
    const { userId, currentUser } = getUserId();

    if (!userId) {
      alert("Please login first to complete your purchase.");
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      alert("Your Beg is empty!");
      return;
    }

    const orderItems = cartItems.map(item => {
      const qty = quantities[String(item.id)] || 1;
      const mrp = Number(item.price) || 0;
      const offerPrice = Math.round((mrp * 0.85) * 100) / 100;

      return {
        id: item.id,
        product_name: item.product_name,
        category: item.category,
        brand: item.brand,
        price: offerPrice,
        product_image: item.product_image,
        quantity: qty
      };
    });

    const totalAmount = Math.round(calculateTotal() * 100) / 100;

    const newOrder = {
      id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      userName: currentUser?.username || currentUser?.email || "Customer",
      items: orderItems,
      totalAmount: totalAmount,
      status: "Order Placed - Fast Delivery"
    };

    // Currently orders are stored in localStorage
    const ordersKey = `orders_${userId}`;
    const storedOrders = JSON.parse(localStorage.getItem(ordersKey)) || [];

    storedOrders.unshift(newOrder);
    localStorage.setItem(ordersKey, JSON.stringify(storedOrders));

    // Clear cart
    localStorage.removeItem(`beg_${userId}`);

    setCartItems([]);
    setQuantities({});

    alert("Order placed successfully! Thank you for shopping with us.");
    navigate('/orders');
  };

  if (!user && !localStorage.getItem("userId")) {
    return (
      <>
        <Navbar />
        <div className="beg-container empty-beg">
          <h2>Your Beg (Shopping Cart)</h2>
          <p>Please login to view and manage items in your Beg.</p>
          <button
            className="btn-beg-shop"
            onClick={() => navigate('/login')}
          >
            Login Now
          </button>
        </div>
        <Footer />
      </>
    );
  }

  const grandTotal = Math.round(calculateTotal() * 100) / 100;

  return (
    <>
      <Navbar />

      <div className="beg-container">
        <h1 className="beg-title">Your Beg (Shopping Cart)</h1>

        {loading ? (
          <p style={{ textAlign: 'center', margin: '40px 0' }}>
            Loading cart items...
          </p>
        ) : cartItems.length === 0 ? (
          <div className="empty-beg">
            <h3>Your Shopping Beg is empty</h3>
            <p>
              Explore our wide collection of stationery products
              and add them to your beg!
            </p>
            <button
              className="btn-beg-shop"
              onClick={() => navigate('/')}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="beg-content">

            <div className="beg-items-list">
              {cartItems.map(item => {
                const qty = quantities[String(item.id)] || 1;
                const mrp = Number(item.price) || 0;
                const offerPrice = Math.round((mrp * 0.85) * 100) / 100;

                return (
                  <div key={item.id} className="beg-item-card">

                    <img
                      src={item.product_image}
                      alt={item.product_name}
                      className="beg-item-img"
                    />

                    <div className="beg-item-details">
                      <h3
                        className="beg-item-name"
                        onClick={() =>
                          navigate(`/viewproduct/${item.id}`, {
                            state: item
                          })
                        }
                      >
                        {item.product_name}
                      </h3>

                      <p className="beg-item-meta">
                        Category: {item.category || "General"} |
                        Brand: {item.brand || "Generic"}
                      </p>

                      {item.userId && (
                        <p className="beg-item-seller">
                          Seller ID: {item.userId}
                        </p>
                      )}

                      <p className="beg-item-stock">
                        {Number(item.stock) > 0 ? "In Stock" : "Out of Stock"}
                      </p>

                      <div className="beg-qty-controls">
                        <label>Qty:</label>

                        <button
                          className="btn-qty"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          -
                        </button>

                        <span className="qty-value">{qty}</span>

                        <button
                          className="btn-qty"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </button>

                        <span
                          className="btn-delete-link"
                          onClick={() => removeItem(item.id)}
                        >
                          Delete
                        </span>
                      </div>
                    </div>

                    <div className="beg-item-price-col">
                      <div className="item-price-main">
                        ₹{(offerPrice * qty).toFixed(2)}
                      </div>

                      {mrp > offerPrice && (
                        <div className="item-mrp-saving">
                          M.R.P: <strike>₹{(mrp * qty).toFixed(2)}</strike>
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>

            <div className="beg-summary-card">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>
                  Items ({cartItems.reduce(
                    (acc, item) =>
                      acc + (quantities[String(item.id)] || 1),
                    0
                  )}):
                </span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Delivery Charge:</span>
                <span style={{ color: '#007600', fontWeight: 600 }}>
                  FREE
                </span>
              </div>

              <hr />

              <div className="summary-row total-row">
                <span>Total Amount:</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>

              <button
                className="btn-proceed-checkout"
                onClick={handleCheckout}
              >
                Proceed to Buy
              </button>
            </div>

          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Beg;
