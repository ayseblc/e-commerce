
import { useState } from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import { loginUser } from "../store/client/clientThunks";

function LoginPage() {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();

  const [loading, setLoading] = useState(false);

  const previousPage = location.state?.from;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      await dispatch(
        loginUser({
          email: data.email.trim(),
          password: data.password,
          rememberMe: data.rememberMe,
        })
      );

      toast.success("Login successful!");

      history.replace(
        typeof previousPage === "string" ? previousPage : "/"
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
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

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-medium">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="your@email.com"
              autoComplete="email"
              {...register("email", {
                required: "Email is required.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address.",
                },
              })}
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
            />

            {errors.email && (
              <p className="text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-medium">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Your password"
              autoComplete="current-password"
              {...register("password", {
                required: "Password is required.",
              })}
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
            />

            {errors.password && (
              <p className="text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember Me */}
          <label className="flex items-center gap-2 text-sm text-[#737373]">
            <input
              type="checkbox"
              {...register("rememberMe")}
              className="h-4 w-4 accent-[#23A6F0]"
            />
            Remember me
          </label>

          {/* Submit */}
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
