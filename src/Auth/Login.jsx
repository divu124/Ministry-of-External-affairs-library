
import { useFormik } from "formik";
import { useState } from "react";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiBookOpen,
  FiShield,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import RESTClient from "../services/RESTClient";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    captcha: "",
    hiddenCaptcha:""
  });

  const {values, handleChange, handleBlur, handleReset, handleSubmit, errors, setErrors} = useFormik({
    initialValues: formData,
    validationSchema: null,
    enableReinitialize: true,
    onSubmit: async (value) =>{
      console.log(value);
      await RESTClient.post("/auth/login",value)
      .then(response=>{
        console.log("response: ",response.data);
        navigate("/admin-dashboard");
      })
      .catch(error=>{
        if (error.response.status === 400) {
            setErrors(error.response.data);
        }
        console.error("ERROR: ", error.response);
      })
    }
  })

  return (
    <div className="flex min-h-[560px] items-center justify-center bg-[#F0F5FC] p-3 sm:p-6">
      <div className="grid min-h-[540px] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_20px_60px_rgba(15,45,90,0.15)] lg:grid-cols-2">

        {/* Left Blue Section */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071D49] via-[#103B78] to-[#1765B5] p-10 text-white lg:flex xl:p-12">

          {/* Background Decorations */}
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[45px] border-white/5" />
          <div className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full border-[55px] border-white/5" />
          <div className="absolute right-12 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-blue-300/10 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg backdrop-blur-md">
                <FiBookOpen size={29} />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-wider">
                  MEA LIBRARY
                </h2>
                <p className="mt-1 text-[10px] font-medium tracking-[3px] text-blue-200">
                  KNOWLEDGE PORTAL
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-md">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-100">
              <FiShield size={14} />
              OFFICIAL DIGITAL LIBRARY
            </div>

            <h1 className="text-5xl font-bold leading-[1.2] tracking-tight">
              Discover.
              <br />
              Learn.
              <br />
              <span className="text-blue-300">Explore.</span>
            </h1>

            <div className="mt-7 h-1 w-20 rounded-full bg-blue-300" />

            <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100">
              Welcome to the Ministry of External Affairs Library.
              Access knowledge, explore resources and discover
              information through our digital library platform.
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-[11px] text-blue-200">
            <span>MEA Library</span>
            <span>Government of India</span>
          </div>
        </div>

        {/* Right Login Section */}
        <div className="flex items-center justify-center bg-white px-6 py-9 sm:px-10 lg:px-12">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#103B78] to-[#1765B5] text-white shadow-md">
                <FiBookOpen size={25} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#102F5C]">
                  MEA LIBRARY
                </h2>
                <p className="text-[10px] font-semibold tracking-[2px] text-blue-500">
                  KNOWLEDGE PORTAL
                </p>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#1453A0]">
                <FiShield size={27} />
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#2867B2]">
                Welcome to MEA Library
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-[#102F5C] sm:text-4xl">
                Welcome Back!
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Sign in to access your account and explore
                the library resources.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#203B60]">
                  Username
                </label>

                <div className="group relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600" />

                  <input
                    type="text"
                    name="username"
                    value={values.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFD] pl-12 pr-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-blue-200 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#203B60]">
                  Password
                </label>

                <div className="group relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFD] pl-12 pr-12 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-blue-200 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-blue-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FiEyeOff size={19} /> : <FiEye size={19} />}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    name="remember"
                    onChange={handleChange}
                    className="h-4 w-4 cursor-pointer accent-blue-700"
                  />
                  Remember me
                </label>

                <a
                  href="/forgot-password"
                  className="text-sm font-semibold text-[#1556A0] transition-colors hover:text-blue-800 hover:underline"
                >
                  Forgot Password?
                </a>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="group flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#103B78] to-[#1765B5] text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#0B2D61] hover:to-[#14549B] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-600/20"
              >
                Sign In
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>

            <div className="mt-8 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-[11px] font-medium text-slate-400">
              <FiShield size={13} className="text-blue-600" />
              Secure Access | MEA Library
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
