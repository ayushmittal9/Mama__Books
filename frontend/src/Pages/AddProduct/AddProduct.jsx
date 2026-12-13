
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './Addproduct.css';

const API_URL = "http://localhost:8080/api/products";

function formatProductImageUrl(imageUrl) {
    try {
        const url = new URL(imageUrl);

        if (url.hostname !== "images.unsplash.com") {
            return imageUrl;
        }

        url.searchParams.set("w", "500");
        url.searchParams.set("auto", "format");
        url.searchParams.set("fit", "crop");
        url.searchParams.set("q", "60");

        return url.toString();
    } catch {
        return imageUrl;
    }
}

function AddProduct() {
    const navigate = useNavigate();
    const { id: routeUserId } = useParams();

    const [product, setProduct] = useState({
        product_name: "",
        category: "",
        brand: "",
        price: "",
        product_image: "",
        description: "",
        stock: ""
    });

    const [loading, setLoading] = useState(false);

    const categories = [
        "Writing Instruments",
        "Notebooks & Paper",
        "Art Supplies",
        "Office Essentials",
        "School Stationery",
        "Files & Folders",
        "Adhesives & Tape",
        "Craft Materials",
        "Organizers",
        "Bags & Backpacks",
        "Lunch Boxes",
        "Bottles & Flasks",
        "Sports Gear",
        "Miscellaneous",
        "craft and papers"
    ];

    function handleChange(event) {
        const { name, value } = event.target;

        setProduct(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const loggedUser = JSON.parse(
            localStorage.getItem("loggedInUser") || "null"
        );

        const userId =
            routeUserId ||
            loggedUser?.id ||
            loggedUser?.userId ||
            localStorage.getItem("userId");

        if (!userId) {
            alert("Please login first!");
            navigate('/login');
            return;
        }

        const newProduct = {
            userId: String(userId),
            product_name: product.product_name.trim(),
            category: product.category,
            brand: product.brand.trim(),
            price: Number(product.price),
            product_image: formatProductImageUrl(product.product_image.trim()),
            description: product.description.trim(),
            stock: Number(product.stock)
        };

        try {
            setLoading(true);

            const response = await axios.post(
                API_URL,
                newProduct
            );

            console.log("Product saved:", response.data);

            alert("Product added successfully!");

            navigate(`/profile/${userId}`, { state: loggedUser || { id: userId } });

        } catch (error) {
            console.error("Product save failed:", error);

            console.error(
                "Backend error:",
                error.response?.data
            );

            alert(
                "Product could not be added: " +
                JSON.stringify(
                    error.response?.data || error.message
                )
            );

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="add-product">

            <div>Add Stationery Product</div>

            <form onSubmit={handleSubmit}>

                <label htmlFor="product-name">
                    Product Name
                </label>

                <input
                    type="text"
                    id="product-name"
                    name="product_name"
                    value={product.product_name}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="category">
                    Category
                </label>

                <select
                    id="category"
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select a Category</option>

                    {categories.map((cat, index) => (
                        <option key={index} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>

                <label htmlFor="brand">
                    Brand
                </label>

                <input
                    type="text"
                    id="brand"
                    name="brand"
                    value={product.brand}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="price">
                    Price (₹)
                </label>

                <input
                    type="number"
                    id="price"
                    name="price"
                    min="0"
                    step="0.01"
                    value={product.price}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="product-image">
                    Product Image URL
                </label>

                <input
                    type="text"
                    id="product-image"
                    name="product_image"
                    value={product.product_image}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="description">
                    Description
                </label>

                <textarea
                    id="description"
                    name="description"
                    value={product.description}
                    onChange={handleChange}
                    rows="3"
                    required
                />

                <label htmlFor="stock">
                    Stock Quantity
                </label>

                <input
                    type="number"
                    id="stock"
                    name="stock"
                    min="0"
                    value={product.stock}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Adding..." : "Add Stationery Item"}
                </button>

            </form>
        </div>
    );
}

export default AddProduct;