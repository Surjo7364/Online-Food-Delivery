import React, { useContext } from "react";
import "./FoodAdd.css";
import { StoreContext } from "../../Components/Context/StoreContext";

const FoodAdd = ({ item }) => {
  const { addToCart } = useContext(StoreContext);

  return (
    <div className="food-card">
      <img src={item.image} alt={item.name} />
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>
      <button onClick={() => addToCart(item._id)}>Add to Cart</button>
    </div>
  );
};

export default FoodAdd;
