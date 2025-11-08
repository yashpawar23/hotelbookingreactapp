import React, { useState } from "react";
import axios from "axios";

// Icons remain the same
const MailIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const LockIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

// Login Component
const LoginForm = ({ onLoginFinish }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = "Please input your Email!";
    if (!formData.password) newErrors.password = "Please input your Password!";
    return newErrors;
  };

  // const handleSubmit = async () => {
  //   const newErrors = validate();
  //   if (Object.keys(newErrors).length > 0) return setErrors(newErrors);

  //   try {
  //     const res = await axios.post("http://localhost:8081/auth/login", formData, { withCredentials: true });
  //     onLoginFinish(res.data.user);
  //   } catch (err) {
  //     alert(err.response?.data?.message || "Login failed");
  //   }
  // };

  const handleSubmit = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors);
  
    try {
      const res = await axios.post("http://localhost:8081/auth/login", formData);
  
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
  
      onLoginFinish(res.data.user);
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };
  

  return (
    <div className="space-y-4">
      <div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <MailIcon />
          </div>
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:border-transparent"
          />
        </div>
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <LockIcon />
          </div>
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:border-transparent"
          />
        </div>
        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-[#18181B] text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
      >
        Log in
      </button>
    </div>
  );
};

// Signup Component
const SignupForm = ({ onSignupFinish }) => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username) newErrors.username = "Please input your Username!";
    if (!formData.email) newErrors.email = "Please input your Email!";
    if (!formData.password) newErrors.password = "Please input your Password!";
    if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm your Password!";
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match!";
    return newErrors;
  };

  const handleSubmit = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors);

    try {
      await axios.post("http://localhost:8081/auth/signup", formData);
      alert("Signup successful! Please login.");
      onSignupFinish && onSignupFinish(formData);
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <UserIcon />
          </div>
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) => handleChange("username", e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:border-transparent"
          />
        </div>
        {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
      </div>

      <div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <MailIcon />
          </div>
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:border-transparent"
          />
        </div>
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <LockIcon />
          </div>
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:border-transparent"
          />
        </div>
        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
      </div>

      <div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <LockIcon />
          </div>
          <input
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:border-transparent"
          />
        </div>
        {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-[#18181B] text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
      >
        Register
      </button>
    </div>
  );
};

// Main AuthForm
const AuthForm = ({ initialTab = "login", onLoginFinish, onSignupFinish }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <div className="w-full bg-white rounded-lg p-6">
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab("login")}
          className={`flex-1 py-3 text-center font-medium transition-colors duration-200 ${
            activeTab === "login" ? "text-[#18181B] border-b-2 border-[#18181B]" : "text-gray-500 hover:text-gray-700"
          }`}
          style={activeTab === "login" ? { color: "#18181B", borderColor: "#18181B" } : {}}
        >
          Login
        </button>
        <button
          onClick={() => setActiveTab("signup")}
          className={`flex-1 py-3 text-center font-medium transition-colors duration-200 ${
            activeTab === "signup" ? "text-black border-b-2 border-[#18181B]" : "text-gray-500 hover:text-gray-700"
          }`}
          style={activeTab === "signup" ? { color: "#18181B", borderColor: "#18181B" } : {}}
        >
          Sign Up
        </button>
      </div>

      <div className="mt-4">
        {activeTab === "login" ? (
          <LoginForm onLoginFinish={onLoginFinish} />
        ) : (
          <SignupForm onSignupFinish={onSignupFinish} />
        )}
      </div>
    </div>
  );
};

export default AuthForm;
