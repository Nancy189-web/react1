import React, { useEffect, useState } from 'react';
import axios from 'axios';
const API = 'http://localhost:5000/api';

export default function Dashboard({ products, refresh }) {
  const [summary, setSummary] = useState(null);
  useEffect(() => {
    axios.get(API + '/reports/summary').then(r => setSummary(r.data));
  }, [refresh]);

  return React.createElement(
    'div',
    { className: 'card' },
    React.createElement('h2', null, 'Dashboard'),
    React.createElement('p', null, 'Total products: ' + products.length),
    summary &&
      React.createElement(
        React.Fragment,
        null,
        React.createElement('p', null, 'Total sales value: ' + summary.totalSales),
        React.createElement(
          'p',
          null,
          'Low stock items: ',
          React.createElement('span', { className: 'low' }, summary.lowStockCount)
        ),
        React.createElement('h3', null, 'Low stock list'),
        React.createElement(
          'ul',
          null,
          summary.lowStock.map(s =>
            React.createElement('li', { key: s.id }, s.name + ' — ' + s.quantity)
          )
        )
      )
  );
}
