import { Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="cart-page empty">
        <ShoppingBag size={64} />
        <h2>Votre panier est vide</h2>
        <p>Il est temps de commencer votre entraînement !</p>
        <Link to="/"><button className="btn-back">Retour à la boutique</button></Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Récapitulatif de votre commande</h2>
      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.cartId} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-item-img" />
            <div className="cart-item-info">
              <h4>{item.title}</h4>
              <p className="item-price">{item.price} €</p>
            </div>
            <button className="btn-remove" onClick={() => removeFromCart(item.cartId)}>
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <div className="total-box">
          <span>Total à régler :</span>
          <span className="total-price">{total.toFixed(2)} €</span>
        </div>
        <button className="btn-checkout" onClick={() => alert("Merci de votre achat ! (Démo)")}>
          Valider la commande
        </button>
      </div>
    </div>
  );
}