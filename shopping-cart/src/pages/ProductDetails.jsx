import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import StarRating from "../components/StarRating";

const ProductDetails = ({ onAdd, onRemove, cart }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = {
          id: data.id,
          name: data.title,
          price: data.price,
          image: data.image,
          category: data.category,
          description: data.description,
          rating: Math.round(data.rating.rate),
        };
        setProduct(formatted);

        // fetch related
        return fetch(
          `https://fakestoreapi.com/products/category/${data.category}`,
        );
      })
      .then((res) => res.json())
      .then((items) => {
        const rel = items
          .filter((p) => p.id !== Number(id))
          .slice(0, 4)
          .map((p) => ({
            id: p.id,
            name: p.title,
            price: p.price,
            image: p.image,
            category: p.category,
            description: p.description,
            rating: Math.round(p.rating.rate),
          }));
        setRelated(rel);
      });
  }, [id]);

  if (!product) return <p style={{ padding: 20 }}>Loading...</p>;

  const qty = cart[product.id]?.qty || 0;

  return (
    <div className="product-details container">
      <button onClick={() => navigate(-1)} className="back-btn">
        ← Back
      </button>

      <div className="details-top">
        <div className="zoom-img">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-info">
          <h2>{product.name}</h2>
          <StarRating rating={product.rating} />
          <p className="category">{product.category}</p>
          <p className="desc">{product.description}</p>
          <h3>${product.price}</h3>

          <div className="qty-controls">
            {qty === 0 ? (
              <>
                <p className="m-0">Add to Cart</p>
                <button onClick={() => onAdd(product)}>+</button>
              </>
            ) : (
              <>
                <button onClick={() => onRemove(product)}>-</button>
                <span>{qty}</span>
                <button onClick={() => onAdd(product)}>+</button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="related-section">
          <h3>Related Products</h3>

          <div className="related-grid">
            {related.map((item) => (
              <div
                key={item.id}
                className="related-card"
                onClick={() => navigate(`/product/${item.id}`)}
              >
                <img src={item.image} alt={item.name} />
                <p>{item.name}</p>
                <strong>${item.price}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
