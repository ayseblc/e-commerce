
import { useState } from "react";
import { Link, useHistory } from "react-router-dom";

function LoginPage() {
  const history = useHistory();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email || !password || !name.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    // DEMO ONLY: No real backend authentication
    const demoUser = {
      name: name.trim(),
      email: email.trim(),
    };

    localStorage.setItem("demoUser", JSON.stringify(demoUser));

    history.push("/");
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

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-medium">
              Display Name
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
            />
          </div>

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
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            className="rounded bg-[#23A6F0] px-6 py-4 font-semibold text-white transition hover:bg-[#168bd0]"
          >
            Login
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

          <p className="text-center text-xs text-gray-400">
            Development demo only – not a real account login.
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
