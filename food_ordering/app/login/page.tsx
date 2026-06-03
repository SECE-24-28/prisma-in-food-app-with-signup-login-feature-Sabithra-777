"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginUser } from "@/app/actions/userActions";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = await loginUser(formData);
    if (result.error) {
      setError(result.error);
    } else {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("username", result.username!);
      router.push("/");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">🍽️ Food Ordering System</h1>
        <h2 className="login-subtitle">Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input type="text" name="username" placeholder="Enter username" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Enter password" required />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <button type="submit" className="login-btn">Login</button>
        </form>
        <p className="login-hint">
          Don&apos;t have an account? <Link href="/signup" className="signup-link">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
