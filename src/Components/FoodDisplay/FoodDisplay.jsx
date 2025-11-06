import React, { useContext, useState } from 'react';
import './FoodDisplay.css';
import { StoreContext } from '../../Components/Context/StoreContext'; // ✅ make sure this path matches

const FoodDisplay = ({ category }) => {
  const { food_list, addToCart, removeFromCart, cartItems } = useContext(StoreContext);
  const [ratings, setRatings] = useState({});

  const handleRating = (id, ratingValue) => {
    setRatings(prev => ({
      ...prev,
      [id]: ratingValue,
    }));
  };

  // 🔍 Filter foods by selected category
  const filteredFoods =
    category === "All"
      ? food_list
      : food_list.filter(item => item.category === category);

  return (
    <div className='food-display'>
      <h2>{category === "All" ? "Popular Foods" : `${category} Dishes`}</h2>
      <div className='food-display-flex'>
        {filteredFoods.map((item, index) => {
          const id = item._id || index;

          return (
            <div key={id} className='food-item'>
              <img src={item.image} alt={item.name} />
              <p className='food-name'>{item.name}</p>
              <p className='food-price'>₹{item.price}</p>
              <p className='food-desc'>{item.description}</p>
              <p className='food-cat'>{item.category}</p>

              {/* ⭐ Rating */}
              <div className='rating'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`star ${ratings[id] >= star ? 'filled' : ''}`}
                    onClick={() => handleRating(id, star)}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* ➕ Item Counter (Linked to Global Cart) */}
              <div className='item-counter'>
                <button onClick={() => removeFromCart(id)}>-</button>
                <span>{cartItems[id] || 0}</span>
                <button onClick={() => addToCart(id)}>+</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
