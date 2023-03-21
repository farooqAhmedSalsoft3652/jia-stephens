import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '../src/Assets/css/fonts.css';
import '../src/Assets/css/globalStyles.css';

// useEffect(() => {
//   console.log("useEffect running...");
//   window.location.replace("/jia-stephens/admin");
// }, []);

// window.location.replace("/user.html");


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
          <App />
    </React.StrictMode>
);