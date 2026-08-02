import { Routes, Route } from "react-router-dom";

import Home from "../components/Home/Home";

import Login from "../../src/pages/Login/Login";
import Register from "./Register/Register";
import OrderPizza from "../components/OrderPizza/OrderPizza";
import BuildPizza from "../components/BuildPizza/BuildPizza";
import Cart from "../components/Cart/Cart";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/orderpizza" element={<OrderPizza />} />
      <Route path="/buildpizza/:id/:cartId?" element={<BuildPizza />} />{" "}
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<h1>404 Not Found</h1>} />
    </Routes>
  );
};

export default AppRoutes;
