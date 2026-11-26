
import { useState } from "react";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiBookOpen,
  FiShield,
  FiGlobe,
} from "react-icons/fi";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);

    // Connect your existing login API here
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl min-h-[600px] lg:min-h-[560px] bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* Left Section */}
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B2545] via-[#123D4A] to-[#0F5132] p-10 xl:p-12 text-white">

          {/* Background Decorations */}
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full border-[45px] border-white/5" />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border-[55px] border-white/5" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center">
                <FiBookOpen size={27} />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-wide">
                  MEA LIBRARY
                </h2>
                <p className="text-xs text-blue-100 tracking-widest">
                  KNOWLEDGE PORTAL
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-md">
            {/* <span className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wider mb-5">
              YOUR GATEWAY TO KNOWLEDGE
            </span> */}

            <h1 className="text-5xl font-bold leading-tight mb-5">
              Discover.
              <br />
              Learn.
              <br />
              <span className="text-emerald-300">Explore.</span>
            </h1>

            {/* <p className="text-blue-100 text-base leading-7">
              Access a world of knowledge, research and information
              through the MEA Library digital platform.
            </p> */}

            {/* <div className="mt-7 flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="h-10 w-10 rounded-full bg-emerald-400 border-2 border-[#123D4A]" />
                <div className="h-10 w-10 rounded-full bg-blue-300 border-2 border-[#123D4A]" />
                <div className="h-10 w-10 rounded-full bg-amber-300 border-2 border-[#123D4A]" />
              </div>
              <p className="text-sm text-blue-100">
                Knowledge connects us all.
              </p>
            </div> */}
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-blue-200">
            {/* <span>© 2026 MEA Library</span>
            <span className="flex items-center gap-2">
              <FiGlobe /> Government of India
            </span> */}
          </div>
        </div>

        {/* Right Login Section */}
        <div className="flex items-center justify-center px-6 py-8 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="flex lg:hidden items-center gap-3 mb-7">
              <div className="h-12 w-12 rounded-xl bg-[#123D4A] text-white flex items-center justify-center">
                <FiBookOpen size={25} />
              </div>
              <div>
                <h2 className="font-bold text-xl text-slate-800">
                  MEA LIBRARY
                </h2>
                <p className="text-xs text-slate-500 tracking-widest">
                  KNOWLEDGE PORTAL
                </p>
              </div>
            </div>

            <div className="mb-6">
              <div className="h-12 w-12 bg-emerald-50 text-[#0F5132] rounded-2xl flex items-center justify-center mb-4">
                <FiShield size={25} />
              </div>

              <h1 className="text-3xl font-bold text-slate-900">
                Welcome Back!
              </h1>

              <p className="mt-2 text-slate-500 text-sm">
                Please enter your credentials to access your account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm outline-none transition-all focus:border-[#14532D] focus:bg-white focus:ring-4 focus:ring-emerald-900/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full h-12 pl-12 pr-12 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm outline-none transition-all focus:border-[#14532D] focus:bg-white focus:ring-4 focus:ring-emerald-900/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#14532D]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FiEyeOff size={19} /> : <FiEye size={19} />}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="h-4 w-4 accent-[#14532D] rounded"
                  />
                  Remember me
                </label>

                <a
                  href="/forgot-password"
                  className="text-sm font-semibold text-[#14532D] hover:text-emerald-700"
                >
                  Forgot Password?
                </a>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="group w-full h-12 rounded-xl bg-gradient-to-r from-[#123D2A] to-[#14532D] hover:from-[#0B3020] hover:to-[#0F5132] text-white font-semibold flex items-center justify-center gap-3 shadow-lg shadow-emerald-900/20 transition-all duration-300 hover:-translate-y-1"
              >
                Sign In
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>

            

            {/* <p className="mt-5 text-center text-xs text-slate-400">
              © 2026 MEA Library. All Rights Reserved.
            </p> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
