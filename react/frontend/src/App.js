import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import Sales from './components/Sales';
import Customers from './components/Customers';
import Reports from './components/Reports';

const API = 'http://localhost:5000/api';

export default function App() {
  const [view, setView] = useState('dashboard');
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await axios.get(API + '/products');
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return React.createElement(
    'div',
    { className: 'app-container' },
    React.createElement(
      'header',
      { className: 'topbar' },
      React.createElement('h1', null, 'Wings Cafe Inventory'),
      React.createElement(
        'nav',
        null,
        React.createElement(
          'button',
          { onClick: () => setView('dashboard') },
          'Dashboard'
        ),
        React.createElement(
          'button',
          { onClick: () => setView('products') },
          'Products'
        ),
        React.createElement(
          'button',
          { onClick: () => setView('sales') },
          'Sales'
        ),
        React.createElement(
          'button',
          { onClick: () => setView('customers') },
          'Customers'
        ),
        React.createElement(
          'button',
          { onClick: () => setView('reports') },
          'Reports'
        )
      )
    ),
    React.createElement(
      'main',
      { className: 'main-content' },
      view === 'dashboard' &&
        React.createElement(Dashboard, { products: products, refresh: fetchProducts }),
      view === 'products' &&
        React.createElement(
          'div',
          { className: 'panel' },
          React.createElement(ProductForm, { refresh: fetchProducts }),
          React.createElement(ProductList, { products: products, refresh: fetchProducts })
        ),
      view === 'sales' &&
        React.createElement(Sales, { products: products, refresh: fetchProducts }),
      view === 'customers' &&
        React.createElement(Customers, { refresh: fetchProducts }),
      view === 'reports' &&
        React.createElement(Reports, { refresh: fetchProducts })
    ),
    React.createElement('footer', { className: 'footer' }, 'Wings Cafe • Inventory System')
  );
}
