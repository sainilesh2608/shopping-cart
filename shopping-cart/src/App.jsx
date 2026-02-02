import { useEffect, useState } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Items from "./components/Items";
import CreatePage from "./pages/CreatePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import ProductDetails from "./pages/ProductDetails";
import HomePage from "./pages/HomePage";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [user, setUser] = useState(null); // 👈 store logged user

  // 🌙 Dark mode
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const [items, setItems] = useState([]);
  const [cart, setCart] = useState({});

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          id: item.id,
          name: item.title,
          price: item.price,
          image: item.image,
          category: item.category,
          description: item.description,
          rating: Math.round(item.rating.rate),
        }));
        setItems(formatted);
      });
  }, []);

  const handleAdd = (item) => {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    });
  };

  const handleRemove = (item) => {
    setCart((prev) => {
      const existing = prev[item.id];
      if (!existing) return prev;

      if (existing.qty === 1) {
        const copy = { ...prev };
        delete copy[item.id];
        return copy;
      }

      return {
        ...prev,
        [item.id]: {
          item,
          qty: existing.qty - 1,
        },
      };
    });
  };

  const cartCount = Object.values(cart).reduce(
    (sum, entry) => sum + entry.qty,
    0
  );

  const location = useLocation();
  const hideHeader = location.pathname === "/login";

  return (
    <>
      {!hideHeader && isLoggedIn && (
        <Header
          cartCount={cartCount}
          setIsLoggedIn={setIsLoggedIn}
          user={user}
          setUser={setUser}
          theme={theme}
          setTheme={setTheme}
          
        />
      )}

      <main className="app-content">
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/login" />
            }
          />

          <Route
            path="/login"
            element={
              isLoggedIn ? (
                <Navigate to="/home" />
              ) : (
                <LoginPage
                  setIsLoggedIn={setIsLoggedIn}
                  setUser={setUser}
                />
              )
            }
          />

          <Route
            path="/home"
            element={isLoggedIn ? <HomePage /> : <Navigate to="/login" />}
          />

          <Route
            path="/products"
            element={
              isLoggedIn ? (
                <Items
                  items={items}
                  cart={cart}
                  onAdd={handleAdd}
                  onRemove={handleRemove}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/product/:id"
            element={
              isLoggedIn ? (
                <ProductDetails
                  cart={cart}
                  onAdd={handleAdd}
                  onRemove={handleRemove}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/cart"
            element={
              isLoggedIn ? (
                <CreatePage
                  cart={cart}
                  onAdd={handleAdd}
                  onRemove={handleRemove}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/profile"
            element={
              isLoggedIn ? (
                <ProfilePage user={user} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
