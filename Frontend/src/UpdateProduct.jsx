import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UpdateProduct() {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [form, setForm] = useState({ name: '', description: '', price: '', image: null });

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data));
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });

    try {
      await axios.put(`http://localhost:5000/api/products/${selectedId}`, formData);
      alert('Product updated');
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelect = (e) => {
    const product = products.find(p => p._id === e.target.value);
    setSelectedId(product._id);
    setForm({ name: product.name, description: product.description, price: product.price, image: null });
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto' }}>
      <h2>Update Product</h2>
      <select onChange={handleSelect}>
        <option value="">Select a product</option>
        {products.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
      </select>

      {selectedId && (
        <form onSubmit={handleUpdate} encType="multipart/form-data">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input value={form.price} type="number" onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input type="file" onChange={(e) => setForm({ ...form, image: e.target.files[0] })} />
          <button type="submit">Update</button>
        </form>
      )}
    </div>
  );
}

export default UpdateProduct;
