
import React, { useState, useEffect } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import './AllProduct.css';

const API_URL = "http://localhost:8080/api/products";

function AllProduct({
  showActions = false,
  title = "All Products",
  userId = null,
  filterIds = null,
}) {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [force, setForce] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        // Fetch products directly from database
        const response = await axios.get(API_URL);

        let allProducts = response.data;

        // Filter products by user ID if required
        if (userId) {
          allProducts = allProducts.filter(
            product => String(product.userId) === String(userId)
          );
        }

        // Filter products by selected IDs if required
        if (Array.isArray(filterIds)) {
          const ids = filterIds.map(id => String(id));

          allProducts = allProducts.filter(product =>
            ids.includes(String(product.id))
          );
        }

        setProducts(allProducts);

      } catch (error) {
        console.error("Error fetching products:", error);
        toast.error("Unable to load products from database");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

  }, [force, userId, filterIds]);

  async function remove_item(id, name) {
    try {
      await axios.delete(`${API_URL}/${id}`);

      toast.success(`${name} has been deleted`);

      setForce(prev => prev + 1);

    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Unable to delete product");
    }
  }

  function viewProduct(product) {
    navigate(`/viewproduct/${product.id}`, { state: product });
  }

  function edit_item(id) {
    navigate(`/updateproduct/${id}`);
  }

  return (
    <div className="Dashboard">
      <div className="dashboard-content">

        <h3>{title}</h3>

        {userId && (
          <p style={{
            fontSize: '0.9em',
            color: '#666',
            marginBottom: '1rem'
          }}>
            Showing products added by you.
          </p>
        )}

        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="products-grid">

            {products.length > 0 ? (
              products.map(product => (

                <div key={product.id} className="product-card">

                  <img
                    src={product.product_image}
                    alt={product.product_name}
                    className="product-image"
                    onClick={() => viewProduct(product)}
                  />

                  <h4
                    onClick={() => viewProduct(product)}
                    style={{ cursor: 'pointer', color: '#007185' }}
                  >
                    {product.product_name}
                  </h4>

                  <p>Category: {product.category}</p>
                  <p>Brand: {product.brand}</p>

                  {product.userId && (
                    <p style={{ fontSize: '0.8rem', color: '#666' }}>
                      Seller ID: {product.userId}
                    </p>
                  )}

                  <p style={{ fontWeight: 'bold', color: '#b12704' }}>
                    Price: ₹{product.price}
                  </p>

                  <p>Stock: {product.stock}</p>

                  <p className="product-desc-preview">
                    {product.description}
                  </p>

                  <div className="buttons" style={{ marginTop: '10px' }}>

                    <button
                      onClick={() => viewProduct(product)}
                      style={{
                        backgroundColor: '#ffd814',
                        color: '#111',
                        fontWeight: 'bold'
                      }}
                    >
                      View Product
                    </button>

                    {showActions && (
                      <>
                        <button onClick={() => edit_item(product.id)}>
                          Edit
                        </button>

                        <button
                          onClick={() => remove_item(
                            product.id,
                            product.product_name
                          )}
                        >
                          Delete
                        </button>
                      </>
                    )}

                  </div>

                </div>

              ))
            ) : (
              <p style={{ textAlign: 'center', color: '#666' }}>
                No products available in database.
              </p>
            )}

          </div>
        )}

      </div>
    </div>
  );
}

export default AllProduct;
