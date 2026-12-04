import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import NotFound from './NotFound';
import reportWebVitals from './reportWebVitals';

// GitHub Pages serves build/404.html (a copy of index.html) for unknown URLs.
const isHome = ['', '/index.html'].includes(window.location.pathname.replace(/\/+$/, ''));

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {isHome ? <App /> : <NotFound />}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
