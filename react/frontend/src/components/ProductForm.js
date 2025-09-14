import React, { useState } from 'react';
import axios from 'axios';
const API = 'http://localhost:5000/api';

export default function ProductForm({ refresh }) {
  const [form, setForm] = useState({ name: '', description: '', category: '', price: '', quantity: '' });

  const submit = async (e) => {
    e.preventDefault();
    await axios.post(API + '/products', form);
    setForm({ name: '', description: '', category: '', price: '', quantity: '' });
    refresh();
  };

  return React.createElement(
    'div',
    { className: 'card', style: { width: 320 } },
    React.createElement('h3', null, 'Add Product'),
    React.createElement(
      'form',
      { onSubmit: submit },
      React.createElement('label', null, 'Name'),
      React.createElement('input', {
        value: form.name,
        onChange: e => setForm({ ...form, name: e.target.value }),
        required: true
      }),
      React.createElement('label', null, 'Description'),
      React.createElement('textarea', {
        value: form.description,
        onChange: e => setForm({ ...form, description: e.target.value })
      }),
      React.createElement('label', null, 'Category'),
      React.createElement('input', {
        value: form.category,
        onChange: e => setForm({ ...form, category: e.target.value })
      }),
      React.createElement('label', null, 'Price'),
      React.createElement('input', {
        type: 'number',
        step: '0.01',
        value: form.price,
        onChange: e => setForm({ ...form, price: e.target.value }),
        required: true
      }),
      React.createElement('label', null, 'Initial Quantity'),
      React.createElement('input', {
        type: 'number',
        value: form.quantity,
        onChange: e => setForm({ ...form, quantity: e.target.value }),
        required: true
      }),
      React.createElement('button', { type: 'submit' }, 'Add')
    )
  );
}
