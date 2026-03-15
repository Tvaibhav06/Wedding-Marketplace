import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, AlertTriangle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { signupUser } from "../services/auth";

const LEFT_IMAGE =
  "https://images.unsplash.com/photo-1762068863020-4ca97ec60cb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900";

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");
    if (!fullName || !email || !password) return;
    if (password.length < 8) return;

    setLoading(true);
    try {
      const response = await signupUser({
        name: fullName,
        email,
        password,
      });
      login(response.data.token, response.data.user);
      navigate({ to: "/" });
    } catch (err: any) {
      if (err.response?.status === 409) {
        setEmailError("This email is already registered.");
      } else if (err.response?.status === 400) {
        setEmailError(err.response?.data?.error || "Invalid details provided.");
      } else {
        setEmailError("Something went wrong. Please try again.");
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
            Create your account
          </h2>
          <p className="font-body text-[15px] text-neutral-mid mb-9">
            Already have an account?{" "}
            <Link to="/login" className="text-brand underline font-medium">
              Log in
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Full name */}
            <div>
              <label className="font-body text-[13px] font-medium text-neutral-mid block mb-1.5">
                Full name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Vaibhav & Priya"
                required
                className="w-full h-12 border-[1.5px] border-warm-border rounded-lg px-4 font-body text-[15px] text-neutral-dark outline-none transition-colors focus:border-brand"
              />
            </div>

            {/* Email */}
            <div>
              <label className="font-body text-[13px] font-medium text-neutral-mid block mb-1.5">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                placeholder="you@example.com"
                required
                className={`w-full h-12 border-[1.5px] rounded-lg px-4 font-body text-[15px] text-neutral-dark outline-none transition-colors focus:border-brand ${
                  emailError ? "border-red-700" : "border-warm-border"
                }`}
              />
              {emailError && (
                <div className="flex items-center gap-1 mt-1.5 font-body text-[13px] text-red-700">
                  <AlertTriangle size={14} /> {emailError}
                </div>
              )}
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
                  required
                  minLength={8}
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
              <p className="font-body text-xs text-neutral-muted mt-1.5">
                Minimum 8 characters
              </p>
            </div>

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
                  Creating account…
                </>
              ) : (
                "Create Account"
              )}
            </button>

            <p className="font-body text-xs text-neutral-muted text-center">
              By creating an account, you agree to our Terms of Service.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
