import StarRating from "../components/StarRating";

const CreatePage = ({ cart, onAdd, onRemove }) => {
  const items = Object.values(cart);

  const total = items.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );

  return (
    <div className="container cart-items-list" style={{ padding: 20, marginTop: 60 }}>
  <h2>Your Cart</h2>

  {items.length === 0 && <p>Cart is empty</p>}

  {items.map(({ item, qty }) => (
    <div key={item.id} className="item-card">
      <img src={item.image} alt={item.name} className="item-img" />

      <div className="item-info">
        <h4>{item.name}</h4>
        <StarRating rating={item.rating} />
        <p className="item-category">{item.category}</p>
        <p className="item-desc">{item.description}</p>
        <p className="item-price">
          ${item.price.toFixed(2)} x {qty} = $
          {(item.price * qty).toFixed(2)}
        </p>
      </div>

      <div className="qty-controls">
        <button onClick={() => onRemove(item)}>-</button>
        <span>{qty}</span>
        <button onClick={() => onAdd(item)}>+</button>
      </div>
    </div>
  ))}

  <h3>Total: ${total.toFixed(2)}</h3>
</div>

  );
};

export default CreatePage;
