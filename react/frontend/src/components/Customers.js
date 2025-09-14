import React, { useEffect, useState } from 'react';
import axios from 'axios';
const API = 'http://localhost:5000/api';

export default function Customers({ refresh }) {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', email: '' });

  useEffect(() => {
    axios.get(API + '/customers').then(r => setCustomers(r.data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await axios.post(API + '/customers', form);
    setForm({ name: '', phone: '', email: '' });
    const res = await axios.get(API + '/customers');
    setCustomers(res.data);
  };

  return React.createElement(
    'div',
    { className: 'card' },
    React.createElement('h3', null, 'Customers'),
    React.createElement(
      'form',
      { onSubmit: submit, style: { maxWidth: 400 } },
      React.createElement('label', null, 'Name'),
      React.createElement('input', {
        value: form.name,
        onChange: e => setForm({ ...form, name: e.target.value }),
        required: true
      }),
      React.createElement('label', null, 'Phone'),
      React.createElement('input', {
        value: form.phone,
        onChange: e => setForm({ ...form, phone: e.target.value })
      }),
      React.createElement('label', null, 'Email'),
      React.createElement('input', {
        value: form.email,
        onChange: e => setForm({ ...form, email: e.target.value })
      }),
      React.createElement('button', { type: 'submit' }, 'Add Customer')
    ),
    React.createElement('h4', null, 'Existing'),
    React.createElement(
      'ul',
      null,
      customers.map(c =>
        React.createElement('li', { key: c.id }, c.name + ' — ' + c.phone)
      )
    )
  );
}
