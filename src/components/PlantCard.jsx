import React, { useState } from "react";

function PlantCard({ plant }) {
  const { name, image, price } = plant;

  // Local state to track stock status for this individual card
  // This does NOT persist to the backend, just updates the UI
  const [isInStock, setIsInStock] = useState(true);

  function handleStockClick() {
    setIsInStock((currentStatus) => !currentStatus);
  }

  return (
    <li className="card" data-testid="plant-item">
      <img src={image} alt={name} />
      <h4>{name}</h4>
      <p>Price: {price}</p>
      {isInStock ? (
        <button className="primary" onClick={handleStockClick}>
          In Stock
        </button>
      ) : (
        <button onClick={handleStockClick}>Out of Stock</button>
      )}
    </li>
  );
}

export default PlantCard;