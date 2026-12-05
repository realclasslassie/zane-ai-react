import { useState } from "react";

// Props use object destructuring: { onLoginSuccess } comes from App.jsx
export default function AuthCard({ onLoginSuccess }) {
  // Tracks whether the user is on Login mode or Sign Up mode
  const [isSignup, setIsSignup] = useState(false);

  // Controlled form inputs (React tracks what the user types)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Error or info message banner
  const [alertMsg, setAlertMsg] = useState("");

  // Switches between Login and Sign Up cleanly
  const toggleMode = (signupState) => {
    setIsSignup(signupState);
    setAlertMsg("");
    setPassword("");
    setConfirmPassword("");
  };

  // Runs when the user clicks LOG IN or SIGN UP
  const handleSubmit = (e) => {
    e.preventDefault(); // Stops the browser from refreshing the page

    if (!email.trim() || !password) {
      setAlertMsg("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setAlertMsg("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setAlertMsg("Password must be at least 8 characters long.");
      return;
    }

    if (isSignup && password !== confirmPassword) {
      setAlertMsg("Passwords do not match.");
      return;
    }

    // Passes the logged-in email up to App.jsx so it opens the chat stage
    setAlertMsg("");
    onLoginSuccess(email.trim());
  };

  return (
    <div className="min-h-screen w-full bg-black text-[#cdcdcd] flex items-center justify-center p-4 sm:p-6">
      {/* Dark neon-bordered card matching your USERDES auth card */}
      <div
        className="w-full max-w-[538px] rounded-[26px] border-[1.5px] border-[#4752c6] px-6 py-8 sm:px-14 sm:py-11 shadow-[0_0_32px_rgba(71,82,198,0.22)]"
        style={{
          background:
            "radial-gradient(circle at 22% 20%, rgba(71, 82, 198, 0.16), transparent 55%), radial-gradient(circle at 80% 82%, rgba(203, 108, 230, 0.12), transparent 55%), #04050e",
        }}
      >
        {/* Title & Subtitle */}
        <h1 className="text-center text-2xl sm:text-[30px] font-bold tracking-wide text-[#cdcdcd] mb-1">
          {isSignup ? "CREATE AN ACCOUNT!" : "WELCOME BACK!"}
        </h1>
        <p className="text-center text-base sm:text-[19px] text-[#cdcdcd] mb-7">
          {isSignup ? "Sign up to get started" : "Log in to continue"}
        </p>

        {/* Validation Alert Box (only shows when alertMsg is not empty) */}
        {alertMsg && (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-[#4752c6] bg-[#4752c6]/15 px-3.5 py-2.5 text-xs sm:text-sm text-white">
            <span>{alertMsg}</span>
            <button
              type="button"
              onClick={() => setAlertMsg("")}
              className="ml-3 font-bold text-[#cdcdcd] hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Controlled Auth Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label className="block text-sm sm:text-[16.5px] mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Sample@gmail.com"
              className="w-full h-[44px] rounded-[10px] border-[1.5px] border-[#cb6ce6] bg-black px-4 text-sm text-white placeholder-[#cdcdcd]/65 focus:border-[#5865ff] focus:outline-none focus:ring-2 focus:ring-[#cb6ce6]/25"
            />
          </div>

          <div>
            <label className="block text-sm sm:text-[16.5px] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                isSignup ? "Create a password" : "Enter your password"
              }
              className="w-full h-[44px] rounded-[10px] border-[1.5px] border-[#cb6ce6] bg-black px-4 text-sm text-white placeholder-[#cdcdcd]/65 focus:border-[#5865ff] focus:outline-none focus:ring-2 focus:ring-[#cb6ce6]/25"
            />
            {isSignup && (
              <p className="mt-1 text-xs text-[#cdcdcd]/65">
                Password must contain at least 8 characters.
              </p>
            )}
          </div>

          {/* Confirm Password (only shown in Sign Up mode) */}
          {isSignup && (
            <div>
              <label className="block text-sm sm:text-[16.5px] mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full h-[44px] rounded-[10px] border-[1.5px] border-[#cb6ce6] bg-black px-4 text-sm text-white placeholder-[#cdcdcd]/65 focus:border-[#5865ff] focus:outline-none focus:ring-2 focus:ring-[#cb6ce6]/25"
              />
            </div>
          )}

          {/* Forgot Password link (only shown in Login mode) */}
          {!isSignup && (
            <div className="text-right">
              <button
                type="button"
                onClick={() =>
                  setAlertMsg("Password recovery is currently unavailable.")
                }
                className="text-xs sm:text-sm text-[#5865ff] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
          )}

          {/* Primary Gradient Submit Button */}
          <button
            type="submit"
            className="w-full h-[47px] mt-2 rounded-xl bg-gradient-to-r from-[#004aad] to-[#cb6ce6] text-base sm:text-[17.5px] font-medium uppercase tracking-wider text-white hover:opacity-90 hover:shadow-[0_0_16px_rgba(203,108,230,0.35)] active:scale-[0.99] transition cursor-pointer"
          >
            {isSignup ? "SIGN UP" : "LOG IN"}
          </button>

          {/* Secondary Microsoft Demo Login Button (Login mode only) */}
          {!isSignup && (
            <button
              type="button"
              onClick={() => onLoginSuccess("Microsoft Account User")}
              className="w-full h-[45px] rounded-xl border-[1.5px] border-[#cdcdcd] bg-transparent text-sm sm:text-base text-[#cdcdcd] flex items-center justify-center gap-2.5 hover:bg-white/5 hover:border-white hover:text-white transition cursor-pointer"
            >
              <span className="grid grid-cols-2 gap-0.5 w-4 h-4">
                <span className="bg-[#f25022]" />
                <span className="bg-[#7fba00]" />
                <span className="bg-[#00a4ef]" />
                <span className="bg-[#ffb900]" />
              </span>
              <span>Continue with Microsoft</span>
            </button>
          )}
        </form>

        {/* Bottom Switch Link (Login <-> Sign Up) */}
        <p className="mt-6 text-center text-sm text-[#cdcdcd]">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <button
            type="button"
            onClick={() => toggleMode(!isSignup)}
            className="font-medium text-[#5865ff] hover:underline cursor-pointer"
          >
            {isSignup ? "Log in" : "Sign up"}
          </button>
        </p>
      </div>
    </div>
  );
}