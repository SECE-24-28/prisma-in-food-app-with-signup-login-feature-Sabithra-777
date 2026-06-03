"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signupUser } from "@/app/actions/userActions";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = await signupUser(formData);
    if (result.error) {
      setError(result.error);
      setSuccess("");
    } else {
      setSuccess("Account created! Redirecting to login...");
      setTimeout(() => router.push("/login"), 1500);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">🍽️ Food Ordering System</h1>
        <h2 className="login-subtitle">Sign Up</h2>
        <form onSubmit={handleSignup} className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input type="text" name="username" placeholder="Choose a username" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Choose a password" required />
          </div>
          {error && <p className="error-msg">{error}</p>}
          {success && <p className="success-msg">{success}</p>}
          <button type="submit" className="login-btn">Sign Up</button>
        </form>
        <p className="login-hint">
          Already have an account? <Link href="/login" className="signup-link">Login</Link>
        </p>
      </div>
    </div>
  );
}
