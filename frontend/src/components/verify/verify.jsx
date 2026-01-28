import React from "react";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';

export default function Verify() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const email = localStorage.getItem('pendingEmail');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.msg || data.error || "Verification failed");
        return;
      }

      setMessage(data.msg);

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.removeItem('pendingEmail');
        navigate('/dashboard');
      }

    } catch {
      setMessage("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-300 flex items-center justify-center text-gray-800">
      <div className="bg-white p-10 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Verify Your Email</h2>
        <p className="mb-4 text-center">Enter the 6-digit code sent to {email}</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="code" className="block text-sm font-medium">
              Verification Code
            </label>
            <input
              id="code"
              name="code"
              type="text"
              placeholder="Enter 6-digit code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="mt-1 block w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              required
              maxLength="6"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md"
          >
            Verify
          </button>
        </form>
        {message && (
          <p className="mt-4 text-center text-sm text-yellow-400">{message}</p>
        )}
      </div>
    </div>
  );
}