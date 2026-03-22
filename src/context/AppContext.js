import React, { createContext, useReducer, useState } from "react";

export const AppContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      return [...state, action.payload];
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <AppContext.Provider value={{ user, setUser, cart, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};