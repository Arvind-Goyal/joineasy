
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { mockUsers } from "../data/mockUsers";

export default function Login() {
  const [role, setRole] = useState("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }

    const selectedUser = mockUsers.find(
      (user) =>
        user.role === role &&
        (
          user.email.toLowerCase() === username.trim().toLowerCase() ||
          user.id.toLowerCase() === username.trim().toLowerCase() ||
          user.name.toLowerCase() === username.trim().toLowerCase()
        )
    );

    if (!selectedUser) {
      setError("Invalid username or selected role.");
      return;
    }

    login(selectedUser);

    navigate(role === "admin" ? "/admin" : "/student");
  };

  const handleForgotPassword = () => {
    setMessage(
      "This is a demo portal. Password recovery is not required."
    );
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-5">

      <div className="w-full max-w-[440px]">

        {/* Branding */}
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-[#292929]">
            Join<span className="text-[#48B5AA]">Eazy</span>
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Assignment & Review Portal
          </p>
        </div>

        <form onSubmit={handleLogin}>

          {/* Role */}
          <div className="mb-5">

            <label className="block text-[15px] text-[#333] mb-2">
              <span className="text-red-500 font-semibold">*</span>
              Role
            </label>

            <div className="flex items-center gap-7">

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="admin"
                  checked={role === "admin"}
                  onChange={() => setRole("admin")}
                  className="accent-[#2685D0] w-4 h-4"
                />
                <span className="text-[15px] text-gray-700">
                  Staff
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="student"
                  checked={role === "student"}
                  onChange={() => setRole("student")}
                  className="accent-[#2685D0] w-4 h-4"
                />
                <span className="text-[15px] text-gray-700">
                  Student
                </span>
              </label>

            </div>
          </div>

          {/* Username */}
          <div className="mb-5">

            <label
              htmlFor="username"
              className="block text-[15px] text-[#333] mb-2"
            >
              <span className="text-red-500 font-semibold">*</span>
              Username
            </label>

            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Email / Username / Staff ID"
              className="w-full h-[46px] border border-[#bdbdbd] px-3 text-[15px] outline-none focus:border-[#48B5AA] transition-colors"
            />

          </div>

          {/* Password */}
          <div className="mb-3">

            <label
              htmlFor="password"
              className="block text-[15px] text-[#333] mb-2"
            >
              <span className="text-red-500 font-semibold">*</span>
              Password
              <span
                title="Demo login: any non-empty password works."
                className="ml-2 inline-flex items-center justify-center w-[17px] h-[17px] rounded-full bg-[#E5F2E5] text-[#458C55] text-xs font-semibold cursor-help"
              >
                i
              </span>
            </label>

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full h-[46px] border border-[#bdbdbd] px-3 text-[15px] outline-none focus:border-[#48B5AA] transition-colors"
            />

          </div>

          {/* Show Password */}
          <label className="flex items-center gap-3 cursor-pointer mb-7">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
              className="w-[20px] h-[20px] accent-[#48B5AA]"
            />

            <span className="text-[15px] text-gray-600">
              Show Password
            </span>
          </label>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-600 mb-4" role="alert">
              {error}
            </p>
          )}

          {/* Information */}
          {message && (
            <p className="text-sm text-[#438C83] mb-4" role="status">
              {message}
            </p>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2">

            <button
              type="submit"
              className="h-[43px] px-7 bg-[#48B5AA] hover:bg-[#389F95] text-white text-[15px] font-medium transition-colors"
            >
              Login
            </button>

            <button
              type="button"
              onClick={handleForgotPassword}
              className="h-[43px] px-5 bg-[#E85B65] hover:bg-[#D94B55] text-white text-[15px] font-medium transition-colors"
            >
              Forgot Password
            </button>

          </div>

        </form>

        {/* Footer */}
        <div className="mt-9 border-t border-gray-100 pt-5">
          <p className="text-xs text-gray-400">
            JoinEazy · Assignment Management System
          </p>
        </div>

      </div>

    </main>
  );
}
