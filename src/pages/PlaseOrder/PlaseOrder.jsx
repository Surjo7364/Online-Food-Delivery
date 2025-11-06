import React, { useContext, useState } from "react";
import "./PlaseOrder.css";
import { StoreContext } from "../../Components/Context/StoreContext";
import { useNavigate } from "react-router-dom";

const PlaseOrder = () => {
  const { getTotalCartAmount } = useContext(StoreContext);
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const totalAmount = getTotalCartAmount() + 20; // include delivery

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePayment = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.address || !formData.city || !formData.zip) {
      alert("Please fill all delivery details.");
      return;
    }

    alert(`Payment successful! Method: ${paymentMethod.toUpperCase()}`);
    navigate("/"); // redirect to home after success
  };

  return (
    <div className="payment-container">
      <h2 className="payment-title">Complete Your Payment 💳</h2>

      <div className="payment-wrapper">
        {/* Left: Delivery Info */}
        <div className="delivery-section">
          <h3>Delivery Details</h3>
          <form onSubmit={handlePayment} className="delivery-form">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="zip"
              placeholder="ZIP / Postal Code"
              value={formData.zip}
              onChange={handleInputChange}
              required
            />
          </form>
        </div>

        {/* Right: Payment Info */}
        <div className="payment-section">
          <h3>Payment Method</h3>

          <div className="payment-options">
            <label>
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Credit / Debit Card
            </label>

            <label>
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={paymentMethod === "upi"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              UPI / NetBanking
            </label>

            <label>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash on Delivery (COD)
            </label>
          </div>

          <div className="order-summary">
            <h3>Order Summary</h3>
            <p>Subtotal: ₹{getTotalCartAmount()}</p>
            <p>Delivery: ₹20</p>
            <h4>Total: ₹{totalAmount}</h4>
          </div>

          <button className="confirm-btn" onClick={handlePayment}>
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaseOrder;
