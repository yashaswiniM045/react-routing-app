import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Cart = () => {
  const { cart } = useContext(AppContext);

  return (
    <div>
      <h1>Cart</h1>
      {cart.length === 0 ? (
        <p>No items</p>
      ) : (
        cart.map((item, index) => (
          <p key={index}>{item.name} - ₹{item.price}</p>
        ))
      )}
    </div>
  );
};

export default Cart;