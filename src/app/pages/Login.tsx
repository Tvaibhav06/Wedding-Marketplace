import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/auth";

const LEFT_IMAGE =
  "https://images.unsplash.com/photo-1762068863020-4ca97ec60cb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const response = await loginUser({ email, password });
      login(response.data.token, response.data.user);
      navigate({ to: "/" });
    } catch (err: any) {
      if (err.response?.status === 401) {
        setError("Invalid email or password. Please try again.");
      } else {
        setError("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen font-body">
      {/* Left panel */}
      <div className="hidden md:flex flex-col items-center justify-end relative overflow-hidden basis-1/2 p-12">
        <img
          src={LEFT_IMAGE}
          alt="Wedding"
          className="absolute inset-0 w-full h-full object-cover saturate-[0.75]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,26,26,0.7)] via-[rgba(26,26,26,0.1)] to-transparent" />
        <div className="relative z-[2] text-center max-w-[420px]">
          <p className="font-heading text-[22px] italic text-white/[0.92] leading-[1.5] mb-7">
            "Every love story deserves a beautiful beginning."
          </p>
          <div className="font-heading text-[28px] font-semibold text-white">
            Vi<span className="text-brand">●</span>vah
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-[1_1_50%] bg-white flex items-center justify-center p-12 max-sm:p-6">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <div className="flex md:hidden justify-center mb-8">
            <span className="font-heading text-[28px] font-semibold text-neutral-dark">
              Vi<span className="text-brand">●</span>vah
            </span>
          </div>

          <h2 className="font-heading text-4xl font-semibold text-neutral-dark mb-2.5 leading-[1.2]">
            Welcome back
          </h2>
          <p className="font-body text-[15px] text-neutral-mid mb-9">
            Don't have an account?{" "}
            <Link to="/signup" className="text-brand underline font-medium">
              Sign up
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Email */}
            <div>
              <label className="font-body text-[13px] font-medium text-neutral-mid block mb-1.5">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-12 border-[1.5px] border-warm-border rounded-lg px-4 font-body text-[15px] text-neutral-dark outline-none transition-colors focus:border-brand"
              />
            </div>

            {/* Password */}
            <div>
              <label className="font-body text-[13px] font-medium text-neutral-mid block mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 border-[1.5px] border-warm-border rounded-lg pl-4 pr-12 font-body text-[15px] text-neutral-dark outline-none transition-colors focus:border-brand"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-neutral-muted flex items-center"
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <div className="text-right mt-1.5">
                <span className="font-body text-[13px] text-brand cursor-pointer">
                  Forgot password?
                </span>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 text-red-700 rounded-lg px-4 py-3 font-body text-sm">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-lg font-body text-[15px] font-medium text-white flex items-center justify-center gap-2 transition-colors mt-2 ${
                loading
                  ? "bg-warm-border cursor-not-allowed"
                  : "bg-brand hover:bg-brand-dark cursor-pointer"
              }`}
            >
              {loading ? (
                <>
                  <div className="w-[18px] h-[18px] border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Logging in…
                </>
              ) : (
                "Log In"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
