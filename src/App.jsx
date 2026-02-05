// import React, { useState } from 'react'
// import ProductList from './components/ProductList'
// import DarkModeToggle from './components/DarkModeToggle'
// import Cart from './components/Cart'
import React, { useState } from 'react';
import ProductList from './components/ProductList';


function App() {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode(!darkMode);

    // TODO: Implement state for dark mode toggle

  // TODO: Implement state for cart management

  // TODO: Implement state for category filtering

  return (
    // <div>
    //   <h1>🛒 Shopping App</h1>
    //   <p>
    //     Welcome! Your task is to implement filtering, cart management, and dark
    //     mode.
    //   </p>

    //   {/* TODO: Render DarkModeToggle and implement dark mode functionality */}

    //   {/* TODO: Implement category filter dropdown */}
    //   <label>Filter by Category: </label>
    //   <select>
    //     <option value="all">All</option>
    //     <option value="Fruits">Fruits</option>
    //     <option value="Dairy">Dairy</option>
    //   </select>
     <div
      style={{
        backgroundColor: darkMode ? '#222' : '#fff',
        color: darkMode ? '#fff' : '#000',
        minHeight: '100vh',
        padding: '2rem',
      }}
    >
      {/* Dynamic button text for Jest test */}
      <button onClick={toggleDarkMode}>
        {darkMode ? 'Toggle Dark Mode: Light' : 'Toggle Dark Mode: Dark'}
      </button>

      <h1>Grocery Shopping App</h1>

      <ProductList />

      {/* TODO: Implement and render Cart component */}
    </div>
  );
}

export default App;
