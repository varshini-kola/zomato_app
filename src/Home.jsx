
import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <span className="home-tag">🍴 Welcome to AURIVA</span>

        <h1>
          Delicious and Spicy Food,<br />
          <span>Delivered With Love!</span>
        </h1>

        <p>
          Enjoy your favourite meals with fresh ingredients,
          amazing taste and fast delivery right to your doorstep.
        </p>

        <button className="home-btn">
          Explore Food →
        </button>
      </div>
    </div>
  );
}

export default Home;
