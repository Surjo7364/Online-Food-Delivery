import React, { use, useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../Components/Context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { food_list, cartItems, addToCart, removeFromCart, getTotalCartAmount } =
    useContext(StoreContext);

  const total = getTotalCartAmount();
  const hasItems = Object.keys(cartItems).length > 0;
  const navigate = useNavigate();

  return (
    <div className="cart">
      <h2 className="cart-title">🛒 Your Cart</h2>

      {hasItems ? (
        <>
          {/* 🧾 Table Header */}
          <div className="cart-header">
            <span className="header-item item-col">Item</span>
            <span className="header-item price-col">Price</span>
            <span className="header-item qty-col">Quantity</span>
            <span className="header-item total-col">Total</span>
          </div>

          {/* 🥗 Cart Items */}
          <div className="cart-items">
            {food_list
              .filter((item) => cartItems[item._id])
              .map((item) => (
                <div className="cart-item" key={item._id}>
                  <div className="item-col">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-img"
                    />
                    <div className="cart-item-details">
                      <h3 className="cart-item-name">{item.name}</h3>
                    </div>
                  </div>

                  <p className="price-col">₹{item.price}</p>

                  <div className="qty-col cart-controls">
                    <button
                      className="cart-btn"
                      onClick={() => removeFromCart(item._id)}
                    >
                      −
                    </button>
                    <span className="cart-qty">{cartItems[item._id]}</span>
                    <button
                      className="cart-btn"
                      onClick={() => addToCart(item._id)}
                    >
                      +
                    </button>
                  </div>

                  <p className="total-col">
                    ₹{item.price * cartItems[item._id]}
                  </p>
                </div>
              ))}
          </div>

          {/* 💰 Cart Summary */}
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>₹{total > 0 ? 20 : 0}</span>
            </div>
            <hr />
            <div className="summary-total">
              <span>Total</span>
              <span>₹{total + (total > 0 ? 20 : 0)}</span>
            </div>

            <button onClick={() => navigate('/placeorder')} className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      ) : (
        <div className="empty-cart">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
            alt="Empty cart"
            className="empty-cart-img"
          />
          <h3>Your cart is empty 😔</h3>
          <p>Add something delicious to your cart!</p>
        </div>
      )}
    </div>
  );
};

export default Cart;
