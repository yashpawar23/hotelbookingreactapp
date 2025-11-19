import React, { useState, useEffect } from "react";
import { Button, Modal, Avatar, Dropdown, Menu } from "antd";
import { useLocation, Link, useNavigate } from "react-router-dom";
import AuthForm from "./AuthForm";
import heroImage from "../assets/heroImage.png";
import { SearchOutlined, GlobalOutlined, UserOutlined, LogoutOutlined, ProfileOutlined, HeartOutlined, BookOutlined,LockOutlined } from "@ant-design/icons";
import axios from "axios";
import ProfileModal from "../accountInfoPages/ProfileModal";
import UpdatePasswordModal from "../accountInfoPages/UpdatePasswordModal";

const Header = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  // Load user from localStorage on mount
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    console.log(loggedUser,"loggedUser")
    if (loggedUser) setUser(loggedUser);
  }, []);

  // Open / close modal
  const openLogin = () => setIsAuthModalOpen(true);
  const closeLogin = () => setIsAuthModalOpen(false);

  // Login
  const onLoginFinish = async (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    setIsAuthModalOpen(false);
  };

  // Signup
  const onSignupFinish = async () => {
    alert("Signup successful! Please login.");
  };

   const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  
    setUser(null);
    navigate("/");
  };
  

  // Profile menu
  const menu = (
    <Menu>
     <Menu.Item icon={<ProfileOutlined />} onClick={() => setIsProfileModalOpen(true)}>My Profile</Menu.Item>
      <Menu.Item icon={<LockOutlined />} onClick={() => setIsPassModalOpen(true)}>Update Password</Menu.Item>
      <Menu.Item icon={<BookOutlined />} onClick={() => navigate("/booked")}>Booked Hotels</Menu.Item>
      <Menu.Item icon={<LogoutOutlined />} onClick={handleLogout}>Logout</Menu.Item>
    </Menu>
  );

  return (
    <>
      {isHomePage ? (
        <div
          className="relative w-full h-[800px] bg-cover bg-center px-10 py-6 flex flex-col justify-between"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          {/* NAVBAR */}
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <GlobalOutlined style={{ fontSize: "32px", color: "#18181B" }} />
              <span className="text-2xl font-semibold text-white">Book My Hotel</span>
            </div>

            {/* NAV */}
            <nav className="flex gap-10 text-white text-lg">
              <Link to="/">Home</Link>
              <Link to="/hotels">Hotels</Link>
              <Link to="/about">About</Link>
            </nav>

            {/* SEARCH + LOGIN / PROFILE */}
            <div className="flex items-center gap-4">
              <SearchOutlined style={{ fontSize: 22, color: "#FFFFFF", cursor: "pointer" }} />
              {user?.email ? (
                <Dropdown overlay={menu} placement="bottomRight">
                  <div className="flex items-center gap-2 cursor-pointer text-2xl text-white">
                    <Avatar  icon={<UserOutlined/>} />
                    <span>{user.firstName}</span>
                  </div>
                </Dropdown>
              ) : (
                <Button type="primary" style={{ backgroundColor: "#18181B" }} onClick={openLogin}>
                  Login
                </Button>
              )}
            </div>
          </div>

          {/* HERO TEXT */}
          <div className="absolute left-10 top-1/2 -translate-y-1/2 text-white max-w-xl">
            <p className="text-sm md:text-base bg-[#49B9FF80] inline-block px-3 py-1 rounded-md">
              The Ultimate Hotel Experience
            </p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight drop-shadow-md mt-3">
              Discover Your Perfect <br /> Getaway Destination
            </h1>
            <p className="mt-3 text-sm md:text-lg max-w-md">
              Unparalleled luxury and comfort await at the world's most exclusive hotels and resorts. Start your journey today.
            </p>
          </div>
        </div>
      ) : (
        <header className="w-full h-[77px] bg-white shadow-sm flex items-center justify-between px-10 fixed top-0 left-0 z-50">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <GlobalOutlined style={{ fontSize: "32px", color: "#18181B" }} />
            <span className="text-2xl font-semibold text-gray-800">Book My Hotel</span>
          </div>

          {/* NAV */}
          <nav className="flex gap-10 text-gray-800 text-lg">
            <Link to="/">Home</Link>
            <Link to="/hotels">Hotels</Link>
            <Link to="/about">About</Link>
          </nav>

          {/* SEARCH + LOGIN / PROFILE */}
          <div className="flex items-center gap-4">
            <SearchOutlined style={{ fontSize: 22, color: "#18181B", cursor: "pointer" }} />
            {user?.email ? (
              <Dropdown overlay={menu} placement="bottomRight">
                <div className="flex items-center gap-2 cursor-pointer">
                  <Avatar icon={<UserOutlined />} />
                  <span className="text-[#18181B] text-2xl">{user.firstName}</span>
                </div>
              </Dropdown>
            ) : (
              <Button type="primary" style={{ backgroundColor: "#18181B" }} onClick={openLogin}>
                Login
              </Button>
            )}
          </div>
        </header>
      )}

      {/* LOGIN/SIGNUP MODAL */}
      <Modal open={isAuthModalOpen} onCancel={closeLogin} footer={null} centered width={500}>
        <AuthForm initialTab="login" onLoginFinish={onLoginFinish} onSignupFinish={onSignupFinish} />
      </Modal>
      <ProfileModal visible={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} />
      <UpdatePasswordModal visible={isPassModalOpen} onClose={() => setIsPassModalOpen(false)} />
    </>
  );
};

export default Header;
// import React, { useState, useEffect } from "react";
// import { Button, Modal, Avatar, Dropdown, Menu } from "antd";
// import { useLocation, Link, useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { setUser, logoutUser } from "../redux/actions/authActions";
// import AuthForm from "./AuthForm";
// import heroImage from "../assets/heroImage.png";
// import ProfileModal from "../accountInfoPages/ProfileModal";
// import UpdatePasswordModal from "../accountInfoPages/UpdatePasswordModal";
// import {
//   SearchOutlined, GlobalOutlined, UserOutlined,
//   LogoutOutlined, ProfileOutlined, BookOutlined, LockOutlined
// } from "@ant-design/icons";

// const Header = () => {
//   const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
//   const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
//   const [isPassModalOpen, setIsPassModalOpen] = useState(false);

//   const user = useSelector((state) => state.auth.user);
//   const dispatch = useDispatch();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const isHomePage = location.pathname === "/";

//   // Load user from localStorage on page refresh
//   useEffect(() => {
//     const storedUser = JSON.parse(localStorage.getItem("user"));
//     if (storedUser) dispatch(setUser(storedUser));
//   }, [dispatch]);

//   const openLogin = () => setIsAuthModalOpen(true);
//   const closeLogin = () => setIsAuthModalOpen(false);

//   const onLoginFinish = (userData) => {
//     dispatch(setUser(userData));
//     localStorage.setItem("user", JSON.stringify(userData));
//     setIsAuthModalOpen(false);
//   };

//   const onSignupFinish = (userData) => {
//     dispatch(setUser(userData));
//     localStorage.setItem("user", JSON.stringify(userData));
//     setIsAuthModalOpen(false);
//   };

//   const handleLogout = () => {
//     dispatch(logoutUser());
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   const menu = (
//     <Menu>
//       <Menu.Item icon={<ProfileOutlined />} onClick={() => setIsProfileModalOpen(true)}>My Profile</Menu.Item>
//       <Menu.Item icon={<LockOutlined />} onClick={() => setIsPassModalOpen(true)}>Update Password</Menu.Item>
//       <Menu.Item icon={<BookOutlined />} onClick={() => navigate("/booked")}>Booked Hotels</Menu.Item>
//       <Menu.Item icon={<LogoutOutlined />} onClick={handleLogout}>Logout</Menu.Item>
//     </Menu>
//   );

//   return (
//     <>
//       {isHomePage ? (
//         <div className="relative w-full h-[800px] bg-cover bg-center px-10 py-6 flex flex-col justify-between" style={{ backgroundImage: `url(${heroImage})` }}>
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <GlobalOutlined style={{ fontSize: 32, color: "#fff" }} />
//               <span className="text-2xl font-semibold text-white">Book My Hotel</span>
//             </div>

//             <nav className="flex gap-10 text-white text-lg">
//               <Link to="/">Home</Link>
//               <Link to="/city/Mumbai">Hotels</Link>
//               <Link to="/about">About</Link>
//             </nav>

//             <div className="flex items-center gap-4">
//               <SearchOutlined style={{ fontSize: 22, color: "#fff", cursor: "pointer" }} />
//               {user ? (
//                 <Dropdown overlay={menu} placement="bottomRight">
//                   <div className="flex items-center gap-2 cursor-pointer text-white">
//                     <Avatar icon={<UserOutlined />} />
//                     <span>{user.username}</span>
//                   </div>
//                 </Dropdown>
//               ) : (
//                 <Button type="primary" style={{ backgroundColor: "#18181B" }} onClick={openLogin}>Login</Button>
//               )}
//             </div>
//           </div>
//         </div>
//       ) : (
//         <header className="w-full h-[77px] bg-white shadow-sm flex items-center justify-between px-10 fixed top-0 left-0 z-50">
//           <div className="flex items-center gap-2">
//             <GlobalOutlined style={{ fontSize: 32 }} />
//             <span className="text-2xl font-semibold text-gray-800">Book My Hotel</span>
//           </div>

//           <nav className="flex gap-10 text-gray-800 text-lg">
//             <Link to="/">Home</Link>
//             <Link to="/city/Mumbai">Hotels</Link>
//             <Link to="/about">About</Link>
//           </nav>

//           <div className="flex items-center gap-4">
//             <SearchOutlined style={{ fontSize: 22, cursor: "pointer" }} />
//             {user ? (
//               <Dropdown overlay={menu} placement="bottomRight">
//                 <div className="flex items-center gap-2 cursor-pointer">
//                   <Avatar icon={<UserOutlined />} />
//                   <span className="text-[#18181B] text-2xl">{user.username}</span>
//                 </div>
//               </Dropdown>
//             ) : (
//               <Button type="primary" style={{ backgroundColor: "#18181B" }} onClick={openLogin}>Login</Button>
//             )}
//           </div>
//         </header>
//       )}

//       <Modal open={isAuthModalOpen} onCancel={closeLogin} footer={null} centered width={500}>
//         <AuthForm initialTab="login" onLoginFinish={onLoginFinish} onSignupFinish={onSignupFinish} />
//       </Modal>

//       <ProfileModal visible={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} />
//       <UpdatePasswordModal visible={isPassModalOpen} onClose={() => setIsPassModalOpen(false)} />
//     </>
//   );
// };

// export default Header;
