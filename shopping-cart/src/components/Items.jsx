import { useNavigate } from "react-router-dom";
import StarRating from "./StarRating";

const Items = ({ items, cart, onAdd, onRemove }) => {
  const navigate = useNavigate();

  return (
    <div className="items-container container">
      {items.map((item) => {
        const qty = cart[item.id]?.qty || 0;

        return (
          <div
            key={item.id}
            className="item-card"
            onClick={() => navigate(`/product/${item.id}`)}
            style={{ cursor: "pointer" }}
          >
            <div className="d-flex">
              <img src={item.image} alt={item.name} className="item-img" />

              <div className="item-info ml-5">
                <h4>{item.name}</h4>
                <StarRating rating={item.rating} />
                <p className="item-category">{item.category}</p>
                <p className="item-desc">{item.description}</p>
                <p className="item-price">${item.price.toFixed(2)}</p>
              </div>
            </div>

            {/* Stop click from bubbling to card */}
            <div
              className="qty-controls"
              onClick={(e) => e.stopPropagation()}
            >
              {qty === 0 ? (
                <button onClick={() => onAdd(item)}>+</button>
              ) : (
                <>
                  <button onClick={() => onRemove(item)}>-</button>
                  <span>{qty}</span>
                  <button onClick={() => onAdd(item)}>+</button>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Items;
