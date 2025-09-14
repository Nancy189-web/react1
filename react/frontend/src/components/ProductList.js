import React from 'react';
import axios from 'axios';
const API = 'http://localhost:5000/api';

export default function ProductList({ products, refresh }) {
  const remove = async (id) => {
    if (!confirm('Delete product?')) return;
    await axios.delete(API + '/products/' + id);
    refresh();
  };

  const markAddStock = async (id) => {
    const amount = Number(prompt('Add quantity (positive) or subtract (negative):', '0'));
    if (!amount) return;
    await axios.post(API + '/stock', { productId: id, change: amount, type: 'manual', note: 'adjustment' });
    refresh();
  };

  return React.createElement(
    'div',
    { className: 'card product-list' },
    React.createElement('h3', null, 'Products'),
    React.createElement(
      'table',
      null,
      React.createElement(
        'thead',
        null,
        React.createElement(
          'tr',
          null,
          React.createElement('th', null, 'Name'),
          React.createElement('th', null, 'Category'),
          React.createElement('th', null, 'Price'),
          React.createElement('th', null, 'Qty'),
          React.createElement('th', null, 'Actions')
        )
      ),
      React.createElement(
        'tbody',
        null,
        products.map(p =>
          React.createElement(
            'tr',
            { key: p.id },
            React.createElement('td', null, p.name),
            React.createElement('td', null, p.category),
            React.createElement('td', null, p.price),
            React.createElement('td', null, p.quantity),
            React.createElement(
              'td',
              null,
              React.createElement('button', { onClick: () => markAddStock(p.id) }, 'Adjust'),
              React.createElement('button', { onClick: () => remove(p.id) }, 'Delete')
            )
          )
        )
      )
    )
  );
}
