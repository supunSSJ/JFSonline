import React from 'react';
import ReactDOM from 'react-dom/client';

const App = () => (
  <div>
    <h1>JFS Online - Customer Web</h1>
    <p>Browse products and place your orders.</p>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
