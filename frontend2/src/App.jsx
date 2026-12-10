
import { useState } from "react";
import "./App.css";

const API = "http://localhost:5000";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const endpoint = isLogin
        ? "/api/auth/login"
        : "/api/auth/register";

      const body = isLogin
        ? { email, password }
        : { name, email, password, role };

      const response = await fetch(`${API}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (isLogin) {
        localStorage.setItem("token", data.token);
        setUser(data.user);
        setMessage("Login successful!");
      } else {
        setMessage("Registration successful! Please login.");
        setIsLogin(true);
        setName("");
        setPassword("");
      }

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setEmail("");
    setPassword("");
    setMessage("Logged out successfully");
  };

  if (user) {
    return (
      <div className="container">
        <div className="card">
          <h1>Welcome, {user.name}!</h1>

          <p>Email: {user.email}</p>

          <p>
            Your role: <strong>{user.role.toUpperCase()}</strong>
          </p>

          {user.role === "user" && (
            <h2>User Dashboard</h2>
          )}

          {user.role === "member" && (
            <h2>Member Dashboard</h2>
          )}

          {user.role === "admin" && (
            <h2>Admin Dashboard</h2>
          )}

          <button onClick={logout}>Logout</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1>{isLogin ? "Login" : "Create Account"}</h1>

        <p>
          {isLogin
            ? "Welcome back! Login to continue."
            : "Register to create your account."}
        </p>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <>
              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>Select Role</label>

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="user">User</option>
                <option value="member">Member</option>
                <option value="admin">Admin</option>
              </select>
            </>
          )}

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isLogin
                ? "Login"
                : "Register"}
          </button>

        </form>

        {message && <p className="message">{message}</p>}

        <p className="switch">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <span onClick={() => {
            setIsLogin(!isLogin);
            setMessage("");
          }}>
            {isLogin ? " Register" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;
