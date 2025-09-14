import React, { useEffect, useState } from 'react';
import axios from 'axios';
const API = 'http://localhost:5000/api';

export default function Reports() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(API + '/sales').then(r => setSales(r.data));
    axios.get(API + '/products').then(r => setProducts(r.data));
  }, []);

  return React.createElement(
    'div',
    { className: 'card' },
    React.createElement('h3', null, 'Reports'),
    React.createElement('h4', null, 'Sales History'),
    React.createElement(
      'table',
      { style: { width: '100%' } },
      React.createElement(
        'thead',
        null,
        React.createElement(
          'tr',
          null,
          React.createElement('th', null, 'Product'),
          React.createElement('th', null, 'Qty'),
          React.createElement('th', null, 'Total'),
          React.createElement('th', null, 'Date')
        )
      ),
      React.createElement(
        'tbody',
        null,
        sales.map(s => {
          const p = products.find(x => x.id === s.productId) || {};
          return React.createElement(
            'tr',
            { key: s.id },
            React.createElement('td', null, p.name || s.productId),
            React.createElement('td', null, s.quantity),
            React.createElement('td', null, s.total),
            React.createElement('td', null, new Date(s.date).toLocaleString())
          );
        })
      )
    )
  );
}
