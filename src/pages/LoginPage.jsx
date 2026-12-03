
import { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import api from "../api/axios";

function LoginPage() {
  const history = useHistory();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/login", {
        email: email.trim(),
        password,
      });

      const { token, name, email: userEmail, role_id } = response.data;

      if (!token) {
        setError("Login failed: No authentication token received.");
        return;
      }

      const user = {
        name,
        email: userEmail,
        role_id,
      };

      localStorage.setItem("authToken", token);
      localStorage.setItem("authUser", JSON.stringify(user));

      window.dispatchEvent(new Event("auth-change"));

      history.push("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-[450px]">
        <h1 className="mb-2 text-center text-3xl font-bold text-[#252B42]">
          Welcome Back
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Login to your account
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-medium">
              Email
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              autoComplete="email"
              required
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-medium">
              Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              autoComplete="current-password"
              required
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-500">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="rounded bg-[#23A6F0] px-6 py-4 font-semibold text-white transition hover:bg-[#168bd0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[#23A6F0]"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
