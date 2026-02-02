import { useNavigate } from "react-router-dom";
import { useState } from "react";

const LoginPage = ({ setIsLoggedIn, setUser }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setErrors({ general: "All fields required" });
      return;
    }

    const res = await fetch(
      `http://localhost:5000/users?email=${email}&password=${password}`,
    );
    const data = await res.json();

    if (data.length === 0) {
      setErrors({ general: "Invalid email or password" });
      return;
    }

    setUser(data[0]); // 👈 store user in state
    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
    navigate("/home");
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      {errors.general && <p className="error-text">{errors.general}</p>}

      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
      <p style={{ marginTop: "15px", textAlign: "center" }}>
        Don’t have an account?{" "}
        <span
          style={{ color: "#2563eb", cursor: "pointer", fontWeight: "500" }}
          onClick={() => navigate("/register")}
        >
          Sign Up
        </span>
      </p>
    </div>
  );
};

export default LoginPage;
