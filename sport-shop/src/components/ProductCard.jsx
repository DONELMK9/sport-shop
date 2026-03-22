const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} className="card-img" />
      <div className="card-body">
        <h3>{product.title}</h3>
        <p className="price">{product.price} €</p>
        <button onClick={() => addToCart(product)}>Ajouter au panier</button>
      </div>
    </div>
  );
};

export default ProductCard;