import "./Navbar.css";
import logo from "../../assets/image/pizzaria.jpeg";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
function Navbar() {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
   const navigate = useNavigate();

   const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
   const currentUser = JSON.parse(localStorage.getItem("currentUser"));

   const handleLogout = () => {
     localStorage.removeItem("isLoggedIn");
     localStorage.removeItem("currentUser");
     navigate("/login");
   };
  return (
    <nav className="navbar">
      <div className="logo-section">
        <h2 className="brand-name">Pizzeria</h2>
        <img src={logo} alt="Pizzeria Logo" className="logo" />
      </div>

      <ul className="nav-links">
        <li>{isLoggedIn && <Link to="/orderpizza">Order Pizza</Link>}</li>
        <li>
          <li>
            {isLoggedIn && <Link to="/buildpizza">Build Your Pizza</Link>}
          </li>
        </li>
      </ul>

      <div className="nav-buttons">
        {isLoggedIn ? (
          <>
            <span className="user-name">👋 {currentUser.name}</span>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button className="login-btn">Login</button>
            </Link>

            <Link to="/register">
              <button className="register-btn">Register</button>
            </Link>
          </>
        )}

         
          <Link to="/cart">
            <button className="cart-btn">
              🛒 Shopping Cart
              <span className="cart-count">{cartCount}</span>
            </button>
          </Link>
        
      </div>
    </nav>
  );
}

export default Navbar;
