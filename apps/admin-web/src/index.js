import React from 'react';
import ReactDOM from 'react-dom/client';

const App = () => (
  <div>
    <h1>JFS Online - Admin Dashboard</h1>
    <p>Welcome to the administration panel.</p>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
