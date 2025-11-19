import { FaInstagram, FaTwitter, FaFacebookF, FaLinkedinIn, FaArrowRight } from "react-icons/fa";
import { GlobalOutlined } from "@ant-design/icons";


const Footer = () => {
  return (
    <footer className="bg-[#18181B] text-white py-14 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* 1️⃣ Left Column */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <GlobalOutlined style={{ fontSize: "32px", color: "#18181B" }} />
            <h2 className="text-2xl font-bold">BookMyHotel</h2>
          </div>

          <p className="text-sm text-gray-300 leading-relaxed mb-6 w-72">
            Discover the world's most extraordinary places to stay, from boutique hotels to luxury villas and private islands.
          </p>

          <div className="flex gap-4 text-xl">
            <FaInstagram className="hover:text-gray-200 cursor-pointer" />
            <FaTwitter className="hover:text-gray-200 cursor-pointer" />
            <FaFacebookF className="hover:text-gray-200 cursor-pointer" />
            <FaLinkedinIn className="hover:text-gray-200 cursor-pointer" />
          </div>
        </div>

        {/* 2️⃣ COMPANY */}
        <div>
          <h3 className="text-lg font-semibold mb-4">COMPANY</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Press</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Partners</li>
          </ul>
        </div>

        {/* 3️⃣ SUPPORT */}
        <div>
          <h3 className="text-lg font-semibold mb-4">SUPPORT</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Safety Information</li>
            <li className="hover:text-white cursor-pointer">Cancellation Options</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">Accessibility</li>
          </ul>
        </div>

        {/* 4️⃣ STAY UPDATED */}
        <div>
          <h3 className="text-lg font-semibold mb-4">STAY UPDATED</h3>
          <p className="text-sm text-gray-300 mb-4">
            Subscribe to our newsletter for travel inspiration and special offers.
          </p>

          <div className="flex items-center bg-white rounded-lg overflow-hidden w-full max-w-xs">
            <input
              type="text"
              placeholder="Enter email"
              className="px-3 py-2 text-black w-full outline-none"
            />
            <button className="bg-[#49B9FF80]  px-3 py-3 flex items-center justify-center hover:opacity-90">
              <FaArrowRight size={16} />
            </button>
          </div>
        </div>

      </div>

      <p className="text-center text-gray-400 text-sm mt-10">
        © {new Date().getFullYear()} BookMyHotel. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
