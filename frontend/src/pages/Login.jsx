import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";
import toast from "react-hot-toast";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const login = async () => {
    try {
      const res = await api.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);

      toast.success("Login Successful");

      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div style={{ padding: 50 }}>
      <h1>TradeGuard Login</h1>

      <input
        placeholder="Email"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <br />
      <br />

      <button onClick={login}>Login</button>

      <br />
      <br />

      <Link to="/register">Create Account</Link>

      <br />
      <br />

      <Link to="/admin-login">Admin Login</Link>
    </div>
  );
}