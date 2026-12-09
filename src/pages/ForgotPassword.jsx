import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword, resetPassword } from "../api/auth.api";
import { Mail, LockKeyhole, KeyRound, LoaderCircle, ArrowLeft } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSendOTP = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);
      const response = await forgotPassword({ email: email.trim() });

      setSuccess(response.message || "Verification code sent to your email.");
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Could not send verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (otp.length !== 6) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await resetPassword({
        email: email.trim(),
        otp,
        newPassword,
      });

      setSuccess(response.message || "Password updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid code or password reset failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-5">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="flex justify-center mb-6">
          <div className="bg-purple-100 text-purple-700 p-4 rounded-2xl">
            <LockKeyhole size={34} />
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Reset Password</h1>
          <p className="text-slate-500 mt-2">
            {step === 1
              ? "Enter your email to receive a verification code."
              : "Enter the code sent to your email and choose a new password."}
          </p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSendOTP} className="space-y-5">
            <label className="block">
              <span className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </span>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  required
                  className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white font-semibold rounded-xl py-3 flex items-center justify-center gap-2"
            >
              {loading ? <LoaderCircle className="animate-spin" size={20} /> : "Send Verification Code"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Verification Code
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 6-digit code"
                  required
                  className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                New Password
              </label>
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  minLength={6}
                  required
                  className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white font-semibold rounded-xl py-3 flex items-center justify-center gap-2"
            >
              {loading ? <LoaderCircle className="animate-spin" size={20} /> : "Reset Password"}
            </button>

            <button
              type="button"
              onClick={() => {
                setStep(1);
                setOtp("");
                setNewPassword("");
                setError("");
                setSuccess("");
              }}
              className="w-full text-purple-700 text-sm font-semibold"
            >
              Change Email Address
            </button>
          </form>
        )}

        {error && (
          <div className="mt-5 bg-red-50 text-red-600 border border-red-100 rounded-xl p-3 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-5 bg-green-50 text-green-700 border border-green-100 rounded-xl p-3 text-sm">
            {success}
            {step === 2 && success.toLowerCase().includes("success") && (
              <Link to="/login" className="block mt-3 font-bold underline">
                Go to Login
              </Link>
            )}
          </div>
        )}

        <Link
          to="/login"
          className="flex items-center justify-center gap-2 text-slate-500 hover:text-purple-700 mt-8 text-sm"
        >
          <ArrowLeft size={17} />
          Back to Login
        </Link>
      </section>
    </main>
  );
}
