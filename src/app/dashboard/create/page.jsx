"use client";
import { useState } from "react";

export default function ProductForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // price কে number & ingredients কে array এ convert করা
    data.price = parseFloat(data.price);
    data.ingredients = data.ingredients.split(",").map(i => i.trim());

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setMessage("Product added successfully ✅");
        form.reset(); // clear form
      } else {
        setMessage("Failed to add product ❌");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error occurred ❌");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto p-6 bg-black shadow rounded flex flex-col gap-4"
    >
      <h1 className="text-2xl font-bold text-white">Add New Product</h1>

      <input name="name" placeholder="Product Name" className="border p-2 rounded" required />
      <input name="brand" placeholder="Brand" className="border p-2 rounded" required />
      <input name="description" placeholder="Description" className="border p-2 rounded" required />
      <input name="usage" placeholder="Usage" className="border p-2 rounded" />
      <input name="weight" placeholder="Weight" className="border p-2 rounded" />
      <input name="price" placeholder="Price" type="number" step="0.01" className="border p-2 rounded" required />
      <input name="manufactureDate" type="date" placeholder="Manufacture Date" className="border p-2 rounded" />
      <input name="expiryDate" type="date" placeholder="Expiry Date" className="border p-2 rounded" />
      <input name="image" placeholder="Image URL" className="border p-2 rounded" />
      <input name="ingredients" placeholder="Ingredients (comma separated)" className="border p-2 rounded" />

      <button type="submit" disabled={loading} className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
        {loading ? "Submitting..." : "Add Product"}
      </button>

      {message && <p className="text-center mt-2 text-white">{message}</p>}
    </form>
  );
}
