import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

export default function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Appel API avec gestion d'erreur (Style défensif)
    fetch("https://fakestoreapi.com/products/category/men's clothing")
      .then(res => {
        if (!res.ok) throw new Error("Impossible de joindre le serveur d'articles.");
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  if (error) return (
    <div className="error-container">
      <h2>Oups ! Une erreur est survenue.</h2>
      <p>{error}</p>
      <button onClick={() => window.location.reload()}>Réessayer</button>
    </div>
  );

  return (
    <div className="shop-container">
      <header className="shop-header">
        <h1>Performance & Style</h1>
        <p>Équipez-vous avec les meilleurs articles de sport.</p>
      </header>
      <div className="product-grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}