import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import './App.css';

function App() {
  
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('sport-cart');
    return saved ? JSON.parse(saved) : [];
  });

  
  useEffect(() => {
    localStorage.setItem('sport-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar cartCount={cart.length} />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home addToCart={addToCart} />} />
            <Route path="/panier" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;