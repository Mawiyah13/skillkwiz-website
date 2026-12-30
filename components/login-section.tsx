"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [forgotNotice, setForgotNotice] = useState(false);

  const switchMode = (nextMode: "signin" | "signup") => {
    setMode(nextMode);
    setErrors({});
    setStatusMessage(null);
    setForgotNotice(false);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === "signup" && name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    if (!email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!emailRegex.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Password is required.";
    } else if (mode === "signup" && password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    if (mode === "signup") {
      if (!confirmPassword) {
        nextErrors.confirmPassword = "Please confirm your password.";
      } else if (confirmPassword !== password) {
        nextErrors.confirmPassword = "Passwords do not match.";
      }
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setForgotNotice(false);
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage(null);
      return;
    }

    if (mode === "signin") {
      setStatusMessage(`Signed in successfully as ${email.trim()}.`);
    } else {
      setStatusMessage(
        `Account created for ${name.trim()} (${email.trim()}). You can now sign in.`
      );
      setPassword("");
      setConfirmPassword("");
    }
  };

  return (
    <section className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-xl overflow-hidden shadow-xl flex flex-col md:flex-row md:h-[488px]">
          {/* Left side — fixed-ratio image panel matching Sign In on both tabs */}
          <div className="w-full md:w-1/2 relative bg-white aspect-square md:aspect-auto md:h-full flex-shrink-0 overflow-hidden">
            <Image
              src="/images/signin.jpg"
              alt="Hands typing on a laptop during a skill assessment"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          {/* Right side — Sign In / Sign Up Form (scrolls internally only if needed) */}
          <div
            className={`w-full md:w-1/2 bg-[#00418d] md:h-full overflow-y-auto flex flex-col ${
              mode === "signup" ? "p-5 sm:p-6" : "p-6 sm:p-8"
            }`}
          >
            <div className="w-full my-auto">
              {/* Mode Toggle */}
              <div
                className={`grid grid-cols-2 bg-white/10 rounded-lg p-1 ${
                  mode === "signup" ? "mb-3.5" : "mb-6"
                }`}
                role="tablist"
                aria-label="Authentication mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signin"}
                  onClick={() => switchMode("signin")}
                  className={`py-2 text-sm font-semibold rounded-md transition-colors ${
                    mode === "signin"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signup"}
                  onClick={() => switchMode("signup")}
                  className={`py-2 text-sm font-semibold rounded-md transition-colors ${
                    mode === "signup"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2
                className={`text-xl font-bold text-white ${
                  mode === "signup" ? "mb-3" : "mb-5"
                }`}
              >
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h2>

              <form
                onSubmit={handleSubmit}
                noValidate
                className={mode === "signup" ? "space-y-2.5" : "space-y-4"}
              >
                {mode === "signup" && (
                  <div>
                    <label htmlFor="auth-name" className="sr-only">
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Full Name"
                      autoComplete="name"
                      className={`w-full bg-gray-100 text-gray-900 px-3 py-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-[#48caed] ${
                        errors.name ? "ring-2 ring-[#f73e5d]" : ""
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#ffd1d8]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="Email"
                    autoComplete="email"
                    className={`w-full bg-gray-100 text-gray-900 ${
                      mode === "signup" ? "px-3 py-2.5" : "p-3"
                    } rounded-md focus:outline-none focus:ring-2 focus:ring-[#48caed] ${
                      errors.email ? "ring-2 ring-[#f73e5d]" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#ffd1d8]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="auth-password" className="sr-only">
                    Password
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password)
                        setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    placeholder="Password"
                    autoComplete={
                      mode === "signin" ? "current-password" : "new-password"
                    }
                    className={`w-full bg-gray-100 text-gray-900 ${
                      mode === "signup" ? "px-3 py-2.5" : "p-3"
                    } rounded-md focus:outline-none focus:ring-2 focus:ring-[#48caed] ${
                      errors.password ? "ring-2 ring-[#f73e5d]" : ""
                    }`}
                  />
                  {errors.password && (
                    <p className="mt-1 text-xs text-[#ffd1d8]" role="alert">
                      {errors.password}
                    </p>
                  )}
                </div>

                {mode === "signup" && (
                  <div>
                    <label htmlFor="auth-confirm-password" className="sr-only">
                      Confirm Password
                    </label>
                    <input
                      id="auth-confirm-password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (errors.confirmPassword)
                          setErrors((prev) => ({
                            ...prev,
                            confirmPassword: undefined,
                          }));
                      }}
                      placeholder="Confirm Password"
                      autoComplete="new-password"
                      className={`w-full bg-gray-100 text-gray-900 px-3 py-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-[#48caed] ${
                        errors.confirmPassword ? "ring-2 ring-[#f73e5d]" : ""
                      }`}
                    />
                    {errors.confirmPassword && (
                      <p className="mt-1 text-xs text-[#ffd1d8]" role="alert">
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>
                )}

                {mode === "signin" && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <label className="flex items-center text-white cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 mr-2 accent-[#f73e5d]"
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotNotice(true);
                        setStatusMessage(null);
                      }}
                      className="text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                {forgotNotice && (
                  <p
                    className="text-xs bg-white/15 text-white rounded-md p-2.5"
                    role="status"
                  >
                    Password reset instructions will be sent to your registered
                    email address.
                  </p>
                )}

                {statusMessage && (
                  <p
                    className="text-xs bg-emerald-500/20 border border-emerald-300/60 text-white rounded-md p-2.5"
                    role="status"
                  >
                    {statusMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className={`w-full bg-[#f73e5d] text-white ${
                    mode === "signup" ? "p-2.5" : "p-3"
                  } rounded-md font-medium hover:bg-[#e13250] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}
                >
                  {mode === "signin" ? "Sign In" : "Create Account"}
                </button>

                <div className={`text-center text-white ${mode === "signup" ? "pt-0.5" : "pt-1"}`}>
                  <p className={`text-sm ${mode === "signup" ? "mb-2" : "mb-3"}`}>
                    — Or {mode === "signin" ? "Login" : "Continue"} with —
                  </p>
                  <div className="flex justify-center space-x-4">
                    {/* Google Icon */}
                    <button
                      type="button"
                      aria-label="Continue with Google"
                      onClick={() =>
                        setStatusMessage(
                          "Google sign-in is not configured in this demo environment."
                        )
                      }
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#48caed]"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                    </button>

                    {/* Apple Icon */}
                    <button
                      type="button"
                      aria-label="Continue with Apple"
                      onClick={() =>
                        setStatusMessage(
                          "Apple sign-in is not configured in this demo environment."
                        )
                      }
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#48caed]"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="#111827"
                        aria-hidden="true"
                      >
                        <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
