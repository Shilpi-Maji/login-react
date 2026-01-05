import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError("Email is required");
      return;
    }

    console.log("📩 Password reset request for:", email);

    alert("If this email exists, a reset link will be sent.");

    setEmail("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md text-center px-6">
        {/* Title */}
        <h1 className="text-2xl font-semibold mb-3">Reset Password</h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-sm mb-8">
          Enter the email id associated with your account <br />
          to recieve an email to reset your password
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-left">
            <label className="text-sm font-medium block mb-1">
              Email<span className="text-red-500">*</span>
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className={`w-full px-4 py-3 rounded border outline-none ${
                error ? "border-red-500" : "border-red-400"
              }`}
            />

            {error && (
              <p className="text-red-500 text-xs mt-1">{error}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded font-semibold transition"
          >
            SUBMIT
          </button>

          {/* Cancel */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-sm font-semibold tracking-wide"
          >
            CANCEL
          </button>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;
