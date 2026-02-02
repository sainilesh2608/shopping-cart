import { useNavigate } from "react-router-dom";

const Header = ({ cartCount, setIsLoggedIn, theme, setTheme, user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "false");
    setIsLoggedIn(false);
    setUser(null); // 👈 clear user from memory
    navigate("/login");
  };

  return (
    <header className="app-header">
      <h3 className="logo" onClick={() => navigate("/home")}>
        Shopping Cart
      </h3>

      <nav className="nav-menu">
        <span onClick={() => navigate("/home")}>Home</span>
        <span onClick={() => navigate("/products")}>Products</span>
        <span onClick={() => navigate("/profile")}>Profile</span>
      </nav>

      <div className="header-actions">
        <div className="user-greeting">
          <span>Hi,</span>
          <strong>{user?.name}</strong>
        </div>

        <div className="cart-icon" onClick={() => navigate("/cart")}>
          🛒
          <span className="cart-badge">{cartCount}</span>
        </div>

        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="btn btn-secondary btn-sm"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <button onClick={handleLogout} className="btn btn-danger btn-sm">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
