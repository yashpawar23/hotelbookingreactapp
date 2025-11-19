import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const TopRatedHotels = () => {
  const [topHotels, setTopHotels] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await axios.get("http://localhost:8081/restapi/get-hotels");
        const hotels = response.data || [];

        // Sort by star_rating and take top 5
        const sortedHotels = hotels
          .filter(h => h.star_rating)
          .sort((a, b) => b.star_rating - a.star_rating)
          .slice(0, 5);

        setTopHotels(sortedHotels);
      } catch (error) {
        console.error("Failed to load hotels:", error);
      }
    };

    fetchHotels();
  }, []);

  return (
    <div className="py-16 bg-white">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-[#18181B]">Top Rated Stays For You</h2>
        <p className="mt-3 text-lg text-[#18181B]/75">
          Hand-picked hotels offering comfort, ambiance and unforgettable hospitality.
        </p>
      </div>

      {/* Cards */}
      <div className="flex justify-center flex-wrap gap-8 px-6">
        {topHotels.map((hotel) => (
          <div
            key={hotel._id}
            className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition w-[320px] overflow-hidden"
          >
            {/* Image */}
            <img
              src={hotel.images?.[0]}
              alt={hotel.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-5 text-[#18181B]">
              <h3 className="text-xl font-semibold">{hotel.name}</h3>
              <p className="text-sm text-[#18181B]/70">{hotel.city}</p>

              {/* Rating */}
              <p className="mt-2 font-medium">
                ⭐ {hotel.star_rating} / 5
              </p>

              {/* Price */}
              <p className="mt-3 text-lg font-bold">
                ₹{hotel.price} <span className="text-sm font-normal">/ night</span>
              </p>

              <button 
                 className="mt-4 w-full py-2 rounded-lg bg-[#18181B] text-white font-semibold hover:opacity-90 transition"
                 onClick={() => navigate(`/hotel/${hotel._id}`)}
                 >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRatedHotels;
