import { Link } from 'react-router-dom';
import { ShoppingCart, Trophy } from 'lucide-react';

const Navbar = ({ cartCount }) => {
  return (
    <nav className="navbar">
      <Link div className="logo" to="/">
        <Trophy size={30} /> <span>SportShop</span>
      </Link>
      <div className="nav-links">
        <Link to="/">Boutique</Link>
        <Link to="/panier" className="cart-icon">
          <ShoppingCart />
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;