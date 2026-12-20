
import React from 'react';
import './Veg.css';
import { useDispatch, useSelector } from 'react-redux';

import {
  addToCart,
  incrementQuantity,
  decrementQuantity
} from "./CartSlice";

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Veg() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart || []);

  const vegItems = [
    { id: 1, name: "Paneer Butter Masala", category: "North Indian", price: 160, description: "Creamy paneer curry with butter and tomato gravy.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 2, name: "Masala Dosa", category: "South Indian", price: 80, description: "Crispy dosa filled with spicy potato masala.", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500" },
    { id: 3, name: "Veg Fried Rice", category: "Chinese", price: 120, description: "Fried rice with vegetables and special sauces.", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 4, name: "Chole Bhature", category: "North Indian", price: 130, description: "Spicy chickpea curry served with fluffy bhature.", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500" },
    { id: 5, name: "Veg Pizza", category: "Italian", price: 220, description: "Cheesy pizza topped with fresh vegetables.", image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500" },
    { id: 6, name: "Veg Burger", category: "Fast Food", price: 100, description: "Crispy vegetable patty with cheese and lettuce.", image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500" },
    { id: 7, name: "Idli Sambar", category: "South Indian", price: 60, description: "Soft steamed idlis served with hot sambar.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500" },
    { id: 8, name: "Pav Bhaji", category: "Street Food", price: 100, description: "Spicy mashed vegetable curry with buttered pav.", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500" },
    { id: 9, name: "Veg Hakka Noodles", category: "Chinese", price: 130, description: "Stir-fried noodles with crunchy vegetables.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 10, name: "Palak Paneer", category: "North Indian", price: 160, description: "Paneer cubes cooked in creamy spinach gravy.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 11, name: "Veg Momos", category: "Tibetan", price: 90, description: "Steamed dumplings stuffed with vegetables.", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500" },
    { id: 12, name: "Aloo Paratha", category: "Breakfast", price: 70, description: "Wheat flatbread stuffed with spicy potatoes.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500" },
    { id: 13, name: "Veg Pulao", category: "Rice", price: 110, description: "Flavourful rice cooked with vegetables and spices.", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500" },
    { id: 14, name: "Gobi Manchurian", category: "Chinese", price: 120, description: "Crispy cauliflower tossed in spicy Manchurian sauce.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 15, name: "Veg Sandwich", category: "Fast Food", price: 80, description: "Fresh vegetable sandwich with cheese and chutney.", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500" },
    { id: 16, name: "Mushroom Masala", category: "North Indian", price: 170, description: "Mushrooms cooked in rich onion tomato gravy.", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500" },
    { id: 17, name: "Veg Spring Rolls", category: "Chinese", price: 100, description: "Crispy rolls filled with seasoned vegetables.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500" },
    { id: 18, name: "Rajma Chawal", category: "North Indian", price: 120, description: "Red kidney bean curry served with steamed rice.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500" },
    { id: 19, name: "Veg Pasta", category: "Italian", price: 160, description: "Creamy pasta with vegetables and herbs.", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500" },
    { id: 20, name: "Dahi Puri", category: "Street Food", price: 60, description: "Crispy puris filled with curd and chutneys.", image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=500" },
    { id: 21, name: "Veg Kathi Roll", category: "Street Food", price: 110, description: "Spiced vegetables wrapped in soft flatbread.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500" },
    { id: 22, name: "Malai Kofta", category: "North Indian", price: 180, description: "Soft vegetable dumplings in creamy gravy.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 23, name: "Veg Thali", category: "Indian Meals", price: 200, description: "Complete meal with rice, roti, curry and dal.", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500" },
    { id: 24, name: "Pesarattu", category: "South Indian", price: 80, description: "Healthy green gram dosa served with chutney.", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500" }
  ];

  return (
    <div className="veg-container">

      <ToastContainer
        position="bottom-center"
        autoClose={2000}
      />

      <div className="veg-grid">

        {vegItems.map((item) => {

          const cartItem = cartItems.find(
            (cartItem) => cartItem.name === item.name
          );

          return (
            <div className="veg-card" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div className="veg-info">

                <h2>{item.name}</h2>

                <span className="veg-category">
                  {item.category}
                </span>

                <p>{item.description}</p>

                <div className="veg-bottom">
                  <h3>₹{item.price}</h3>
                </div>

              </div>

              <div className="veg-actions">

                <button
                  onClick={() => {
                    dispatch(addToCart(item));
                    toast.success(
                      `${item.name} added to cart successfully!`
                    );
                  }}
                >
                  Add to Cart
                </button>

                {cartItem && (
                  <div className="quantity-controls">

                    <button
                      disabled={Number(cartItem.quantity) <= 1}
                      onClick={() => dispatch(decrementQuantity(item))}
                    >
                      −
                    </button>

                    <span>{cartItem.quantity}</span>

                    <button
                      onClick={() => dispatch(incrementQuantity(item))}
                    >
                      +
                    </button>

                  </div>
                )}

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Veg;
