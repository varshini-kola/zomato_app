
import React from 'react';
import './Desert.css';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  incrementQuantity,
  decrementQuantity
} from './CartSlice';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Desert() {

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart || []);

  const desertItems = [
    {
      id: 101,
      name: "Gulab Jamun",
      category: "Indian Dessert",
      price: 60,
      description: "Soft milk dumplings soaked in sweet sugar syrup.",
      image: "https://images.unsplash.com/photo-1666190092159-3c6c5c9f0e0c?w=500"
    },
    {
      id: 102,
      name: "Rasgulla",
      category: "Bengali Dessert",
      price: 70,
      description: "Soft and spongy cottage cheese balls in sugar syrup.",
      image: "https://images.unsplash.com/photo-1601303516534-4a8c5e6f4c0b?w=500"
    },
    {
      id: 103,
      name: "Double Ka Meetha",
      category: "Hyderabadi Dessert",
      price: 90,
      description: "Traditional bread pudding with milk, nuts and saffron.",
      image: "https://images.unsplash.com/photo-1571167530149-c1105bce5a14?w=500"
    },
    {
      id: 104,
      name: "Qubani Ka Meetha",
      category: "Hyderabadi Dessert",
      price: 120,
      description: "Rich apricot dessert served with creamy topping.",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
    },
    {
      id: 105,
      name: "Kaju Katli",
      category: "Indian Sweet",
      price: 100,
      description: "Delicate cashew fudge with a rich traditional taste.",
      image: "https://images.unsplash.com/photo-1605197161470-5d6c7c1c9c1b?w=500"
    },
    {
      id: 106,
      name: "Jalebi",
      category: "Indian Sweet",
      price: 50,
      description: "Crispy golden spirals dipped in sugar syrup.",
      image: "https://images.unsplash.com/photo-1601303516534-4a8c5e6f4c0b?w=500"
    },
    {
      id: 107,
      name: "Rasmalai",
      category: "Indian Dessert",
      price: 90,
      description: "Soft cheese patties soaked in creamy saffron milk.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      id: 108,
      name: "Kulfi",
      category: "Frozen Dessert",
      price: 60,
      description: "Traditional creamy Indian frozen milk dessert.",
      image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500"
    },
    {
      id: 109,
      name: "Chocolate Brownie",
      category: "Chocolate Dessert",
      price: 120,
      description: "Rich chocolate brownie with a soft fudgy centre.",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
    },
    {
      id: 110,
      name: "Chocolate Lava Cake",
      category: "Chocolate Dessert",
      price: 140,
      description: "Warm chocolate cake with a molten centre.",
      image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500"
    },
    {
      id: 111,
      name: "Black Forest Cake",
      category: "Cake",
      price: 130,
      description: "Chocolate sponge layered with cream and cherries.",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
      id: 112,
      name: "Red Velvet Cake",
      category: "Cake",
      price: 150,
      description: "Soft red velvet sponge with cream cheese frosting.",
      image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500"
    },
    {
      id: 113,
      name: "Cheesecake",
      category: "International Dessert",
      price: 160,
      description: "Creamy cheesecake with a buttery biscuit base.",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500"
    },
    {
      id: 114,
      name: "Chocolate Ice Cream",
      category: "Ice Cream",
      price: 80,
      description: "Smooth and creamy chocolate flavoured ice cream.",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
      id: 115,
      name: "Vanilla Ice Cream",
      category: "Ice Cream",
      price: 70,
      description: "Classic vanilla ice cream with a creamy texture.",
      image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=500"
    },
    {
      id: 116,
      name: "Strawberry Ice Cream",
      category: "Ice Cream",
      price: 80,
      description: "Fresh strawberry flavoured creamy ice cream.",
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500"
    },
    {
      id: 117,
      name: "Falooda",
      category: "Indian Dessert",
      price: 110,
      description: "Refreshing dessert with milk, vermicelli and ice cream.",
      image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500"
    },
    {
      id: 118,
      name: "Carrot Halwa",
      category: "Indian Sweet",
      price: 90,
      description: "Traditional carrot pudding cooked with milk and ghee.",
      image: "https://images.unsplash.com/photo-1605197161470-5d6c7c1c9c1b?w=500"
    },
    {
      id: 119,
      name: "Moong Dal Halwa",
      category: "Indian Sweet",
      price: 100,
      description: "Rich lentil pudding prepared with ghee and dry fruits.",
      image: "https://images.unsplash.com/photo-1601303516534-4a8c5e6f4c0b?w=500"
    },
    {
      id: 120,
      name: "Mango Mousse",
      category: "Mousse",
      price: 120,
      description: "Light and creamy mousse made with sweet mangoes.",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
    },
    {
      id: 121,
      name: "Tiramisu",
      category: "Italian Dessert",
      price: 180,
      description: "Classic creamy coffee flavoured Italian dessert.",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500"
    },
    {
      id: 122,
      name: "Donut",
      category: "Bakery",
      price: 70,
      description: "Soft fluffy donut topped with chocolate glaze.",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500"
    },
    {
      id: 123,
      name: "Waffles",
      category: "International Dessert",
      price: 130,
      description: "Golden crispy waffles served with chocolate sauce.",
      image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500"
    },
    {
      id: 124,
      name: "Apple Pie",
      category: "Bakery",
      price: 140,
      description: "Classic baked apple pie with a buttery crust.",
      image: "https://images.unsplash.com/photo-1562007908-17c67e878c88?w=500"
    },
    {
      id: 125,
      name: "Puran Poli",
      category: "Traditional Sweet",
      price: 80,
      description: "Traditional sweet flatbread filled with jaggery and lentils.",
      image: "https://images.unsplash.com/photo-1601303516534-4a8c5e6f4c0b?w=500"
    }
  ];

  return (
    <div className="veg-container">

      <ToastContainer position="bottom-center" autoClose={2000} />

      <div className="veg-grid">

        {desertItems.map((item) => {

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

export default Desert;
