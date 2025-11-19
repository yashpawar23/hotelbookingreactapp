import React, { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/actions/authActions";

// Icons
const MailIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const LockIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
    />
  </svg>
);

const UserIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 7a4 4 0 11-8 0  8 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

// ✅ LOGIN FORM
const LoginForm = ({ onLoginFinish }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.email) errs.email = "Please input your Email!";
    if (!formData.password) errs.password = "Please input your Password!";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) return setErrors(errs);

    try {
      const res = await axios.post(
        "http://localhost:8081/auth/login",
        formData
      );
      console.log(res,"logedin")
      const userData = {
        firstName: res.data.user.firstName, 
        lastName: res.data.user.lastName,
        email: res.data.user.email,
      };
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(userData));

      dispatch(setUser(res.data.user)); // ✅ Redux Update
      onLoginFinish(res.data.user);
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="space-y-4">
      {/* Email */}
      <div className="relative">
        <span className="absolute left-3 top-2 text-gray-400">
          <MailIcon />
        </span>
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="w-full pl-10 border rounded-md p-2"
        />
      </div>
      {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}

      {/* Password */}
      <div className="relative">
        <span className="absolute left-3 top-2 text-gray-400">
          <LockIcon />
        </span>
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => handleChange("password", e.target.value)}
          className="w-full pl-10 border rounded-md p-2"
        />
      </div>
      {errors.password && (
        <p className="text-red-500 text-xs">{errors.password}</p>
      )}

      <button
        onClick={handleSubmit}
        className="w-full bg-black text-white py-2 rounded-md"
      >
        Log in
      </button>
    </div>
  );
};

// ✅ SIGNUP FORM
const SignupForm = ({ onSignupFinish }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.firstName) errs.firstName = "Please input your FirstName!";
    if (!formData.lastName) errs.lastName = "Please input your LastName!";
    if (!formData.email) errs.email = "Please input your Email!";
    if (!formData.password) errs.password = "Please input your Password!";
    if (!formData.confirmPassword)
      errs.confirmPassword = "Please confirm your Password!";
    else if (formData.password !== formData.confirmPassword)
      errs.confirmPassword = "Passwords do not match!";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) return setErrors(errs);

    try {
      const res = await axios.post(
        "http://localhost:8081/auth/signup",
        formData
      );

      const userData = {
        firstName: res.data.user.firstName, 
        lastName: res.data.user.lastName,
        email: res.data.user.email,
      };
      localStorage.setItem("user", JSON.stringify(userData));

      dispatch(setUser(res.data.user)); // ✅ Redux Update
      onSignupFinish && onSignupFinish(userData);

      alert("Signup Successful! Please login.");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <span className="absolute left-3 top-2 text-gray-400">
          <UserIcon />
        </span>
        <input
          type="text"
          placeholder="First Name"
          value={formData.firstName}
          onChange={(e) => handleChange("firstName", e.target.value)}
          className="w-full pl-10 border rounded-md p-2"
        />
      </div>
       {errors.firstName && (
        <p className="text-red-500 text-xs">{errors.firstName}</p>
      )}

      {/* Last Name */}
      <div className="relative">
        <span className="absolute left-3 top-2 text-gray-400">
          <UserIcon />
        </span>
        <input
          type="text"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={(e) => handleChange("lastName", e.target.value)}
          className="w-full pl-10 border rounded-md p-2"
        />
      </div>
      {errors.lastName && (
        <p className="text-red-500 text-xs">{errors.lastName}</p>
      )}

      {/* Email */}
      <div className="relative">
        <span className="absolute left-3 top-2 text-gray-400">
          <MailIcon />
        </span>
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="w-full pl-10 border rounded-md p-2"
        />
      </div>
      {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}

      {/* Password */}
      <div className="relative">
        <span className="absolute left-3 top-2 text-gray-400">
          <LockIcon />
        </span>
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => handleChange("password", e.target.value)}
          className="w-full pl-10 border rounded-md p-2"
        />
      </div>

      {/* Confirm Password */}
      <div className="relative">
        <span className="absolute left-3 top-2 text-gray-400">
          <LockIcon />
        </span>
        <input
          type="password"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
          className="w-full pl-10 border rounded-md p-2"
        />
      </div>

      {errors.confirmPassword && (
        <p className="text-red-500 text-xs">{errors.confirmPassword}</p>
      )}

      <button
        onClick={handleSubmit}
        className="w-full bg-black text-white py-2 rounded-md"
      >
        Register
      </button>
    </div>
  );
};

// ✅ MAIN COMPONENT (DON'T CHANGE)
const AuthForm = ({ initialTab = "login", onLoginFinish, onSignupFinish }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="w-full bg-white rounded-lg p-6">
      <div className="flex border-b mb-6">
        <button
          onClick={() => setActiveTab("login")}
          className={`flex-1 py-3 ${
            activeTab === "login" ? "text-black border-b-2" : "text-gray-400"
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setActiveTab("signup")}
          className={`flex-1 py-3 ${
            activeTab === "signup" ? "text-black border-b-2" : "text-gray-400"
          }`}
        >
          Sign Up
        </button>
      </div>

      {activeTab === "login" ? (
        <LoginForm onLoginFinish={onLoginFinish} />
      ) : (
        <SignupForm onSignupFinish={onSignupFinish} />
      )}
    </div>
  );
};

export default AuthForm;
