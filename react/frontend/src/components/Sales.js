import React, { useState } from 'react';
import axios from 'axios';
const API = 'http://localhost:5000/api';

export default function Sales({ products, refresh }) {
  const [sale, setSale] = useState({ productId: '', quantity: 1, price: 0, customerId: '' });

  const submit = async (e) => {
    e.preventDefault();
    await axios.post(API + '/sales', sale);
    setSale({ productId: '', quantity: 1, price: 0, customerId: '' });
    refresh();
  };

  return React.createElement(
    'div',
    { className: 'card', style: { maxWidth: 600 } },
    React.createElement('h3', null, 'Record Sale'),
    React.createElement(
      'form',
      { onSubmit: submit },
      React.createElement('label', null, 'Product'),
      React.createElement(
        'select',
        {
          value: sale.productId,
          onChange: e => setSale({ ...sale, productId: e.target.value }),
          required: true
        },
        React.createElement('option', { value: '' }, '-- choose --'),
        products.map(p =>
          React.createElement(
            'option',
            { key: p.id, value: p.id, 'data-price': p.price },
            p.name + ' (' + p.quantity + ')'
          )
        )
      ),
      React.createElement('label', null, 'Quantity'),
      React.createElement('input', {
        type: 'number',
        value: sale.quantity,
        onChange: e => setSale({ ...sale, quantity: e.target.value }),
        required: true
      }),
      React.createElement('label', null, 'Price (per unit)'),
      React.createElement('input', {
        type: 'number',
        step: '0.01',
        value: sale.price,
        onChange: e => setSale({ ...sale, price: e.target.value }),
        required: true
      }),
      React.createElement('label', null, 'Customer ID (optional)'),
      React.createElement('input', {
        value: sale.customerId,
        onChange: e => setSale({ ...sale, customerId: e.target.value })
      }),
      React.createElement('button', { type: 'submit' }, 'Save Sale')
    )
  );
}
