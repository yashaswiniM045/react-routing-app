import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const Login = () => {
  const { setUser } = useContext(AppContext);
  const [name, setName] = useState("");

  const handleLogin = () => {
    setUser(name);
  };

  return (
    <div>
      <h1>Login</h1>
      <input
        type="text"
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;