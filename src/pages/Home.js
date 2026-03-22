import React, { useState, useEffect, useCallback } from "react";

const Home = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Home Loaded");
  }, []);

  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  return (
    <div>
      <h1>Welcome to MyShop 🛒</h1>
      <p>Best products at best prices!</p>

      <h3>Visitors: {count}</h3>
      <button onClick={increment}>Increase</button>
    </div>
  );
};

export default Home;