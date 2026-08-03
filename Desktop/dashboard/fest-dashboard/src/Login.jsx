import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);

    setTimeout(() => {
      if (
        email === "admin@fest.com" &&
        password === "123456"
      ) {
        onLogin();
      } else {
        alert("Invalid Email or Password");
      }

      setLoading(false);
    }, 1200);
  };

  return (
    <div className="loginPage">
      <div className="loginBox">

        <div className="loginLogo">
          <div className="logoCircle"></div>

          <div>
            <h1>Sali.in</h1>
            <p className="logoText">Make your fest easy</p>
          </div>
        </div>

        <div className="secureBadge">
          🛡 Secure Login
        </div>

        <h2>Welcome Back</h2>

        <p className="subtitle">
          Login to continue to your dashboard.
        </p>

        <label>Email</label>

        <div className="inputGroup">

          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <label>Password</label>

        <div className="inputGroup">

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            className="eyeIcon"
            onClick={() =>
              setShowPassword(!showPassword)
            }
          >
            {showPassword ? "" : "👁"}
          </span>
        </div>

        <button
          type="button"
          className="loginBtn"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "→ Login"}
        </button>

      </div>
    </div>
  );
}

export default Login;