import React, { useReducer, useContext } from "react";
import { AppContext } from "../context/AppContext";
import "./Products.css";

const initialProducts = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "https://via.placeholder.com/150"
  },
  {
    id: 2,
    name: "Phone",
    price: 20000,
    image: "https://via.placeholder.com/150"
  }
];

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state];
    default:
      return state;
  }
};

const Products = () => {
  const [products] = useReducer(reducer, initialProducts);
  const { dispatch } = useContext(AppContext);

  return (
    <div>
      <h1>Products</h1>

      <div className="product-container">
        {products.map((item) => (
          <div key={item.id} className="card">
            <img src={item.image} alt="" />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button
              onClick={() =>
                dispatch({ type: "ADD_TO_CART", payload: item })
              }
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;