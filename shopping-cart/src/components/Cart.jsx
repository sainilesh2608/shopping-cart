// const Cart = ({ cart, onAdd, onRemove }) => {
//   const items = Object.values(cart);

//   const total = items.reduce(
//     (sum, entry) => sum + entry.item.price * entry.qty,
//     0
//   );

//   if (items.length === 0) {
//     return <p style={{ padding: "20px" }}>Cart is empty</p>;
//   }

//   return (
//     <div className="cart-panel">
//       <h3>Your Cart</h3>

//       {items.map(({ item, qty }) => (
//         <div key={item.id} className="cart-row">
//           <span>{item.name}</span>
//           <div className="qty-controls">
//             <button onClick={() => onRemove(item)}>-</button>
//             <span>{qty}</span>
//             <button onClick={() => onAdd(item)}>+</button>
//           </div>
//           <span>${(item.price * qty).toFixed(2)}</span>
//         </div>
//       ))}

//       <hr />
//       <h4>Total: ${total.toFixed(2)}</h4>
//     </div>
//   );
// };

// export default Cart;
