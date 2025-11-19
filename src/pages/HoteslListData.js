import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Pagination } from "antd";

const HotelsListData = () => {
  const navigate = useNavigate();
  const { city } = useParams();

  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);

  const [searchText, setSearchText] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);

  // ✅ NEW STATE FOR SORTING
  const [sortOrder, setSortOrder] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const hotelsPerPage = 10;

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const url = `http://localhost:8081/restapi/get-hotels${city ? `?city=${city}` : ""}`;
        const res = await axios.get(url);
        setHotels(res.data || []);
        setFilteredHotels(res.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHotels();
  }, [city]);

  const priceRanges = [
    { label: "₹500 - ₹1500", min: 500, max: 1500 },
    { label: "₹1500 - ₹3000", min: 1500, max: 3000 },
    { label: "₹3000 - ₹5000", min: 3000, max: 5000 },
    { label: "₹5000 - ₹8000", min: 5000, max: 8000 },
    { label: "₹8000+", min: 8000, max: Infinity },
  ];

  const handleFilter = () => {
    let filtered = [...hotels];

    filtered = filtered.filter(
      (hotel) =>
        hotel.name.toLowerCase().includes(searchText.toLowerCase()) ||
        hotel.city.toLowerCase().includes(searchText.toLowerCase())
    );

    if (selectedPrices.length > 0) {
      filtered = filtered.filter((hotel) =>
        selectedPrices.some(
          (range) =>
            hotel.pricePerNight >= range.min &&
            hotel.pricePerNight <= range.max
        )
      );
    }

    if (selectedRatings.length > 0) {
      filtered = filtered.filter((hotel) =>
        selectedRatings.includes(hotel.star_rating)
      );
    }

    // ✅ APPLY SORTING AT THE END (ONLY ADDITION)
    if (sortOrder === "low") {
      filtered.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortOrder === "high") {
      filtered.sort((a, b) => b.pricePerNight - a.pricePerNight);
    }

    setFilteredHotels(filtered);
    setCurrentPage(1);
  };

  const togglePrice = (range) => {
    setSelectedPrices((prev) =>
      prev.includes(range) ? prev.filter((r) => r !== range) : [...prev, range]
    );
  };

  const toggleRating = (rating) => {
    setSelectedRatings((prev) =>
      prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating]
    );
  };

  useEffect(() => {
    handleFilter();
  }, [searchText, selectedPrices, selectedRatings, sortOrder]); // ✅ sortOrder added

  // Pagination Logic
  const indexOfLastHotel = currentPage * hotelsPerPage;
  const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage;
  const currentHotels = filteredHotels.slice(indexOfFirstHotel, indexOfLastHotel);

  const totalPages = Math.ceil(filteredHotels.length / hotelsPerPage);

  return (
    <div className="px-6 py-10 bg-[#FFF] min-h-screen">

      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-700 mb-6 hover:text-black transition"
      >
        <ArrowLeftOutlined className="mr-2" /> Back
      </button>

      <h2 className="text-3xl font-bold text-[#18181B] mb-6">
        {city ? `Hotels in ${city}` : "Hotels"}
      </h2>

      <div className="flex gap-8">

        {/* FILTERS */}
        <div className="w-1/4 bg-white p-5 rounded-lg shadow-md h-fit">
          <h3 className="font-bold text-lg mb-4 text-[#18181B]">Filters</h3>

          <input
            type="text"
            placeholder="Search city / hotel name"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full border rounded-md px-3 py-2 mb-5 text-[#18181B]"
          />

          <div className="mb-5 text-[#18181B]">
            <label className="text-sm font-semibold">Check In</label>
            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full border rounded-md px-3 py-2 mt-1" />

            <label className="text-sm font-semibold mt-3 block">Check Out</label>
            <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full border rounded-md px-3 py-2 mt-1" />
          </div>

          <div className="mb-5 text-[#18181B]">
            <h4 className="font-semibold mb-2">Price Range</h4>
            {priceRanges.map((range, i) => (
              <label key={i} className="flex items-center gap-2 mb-1 cursor-pointer">
                <input type="checkbox" onChange={() => togglePrice(range)} />
                {range.label}
              </label>
            ))}
          </div>

          <div className="mb-5 text-[#18181B]">
            <h4 className="font-semibold mb-2">Rating</h4>
            {[5, 4, 3, 2].map((star) => (
              <label key={star} className="flex items-center gap-2 mb-1 cursor-pointer">
                <input type="checkbox" onChange={() => toggleRating(star)} />
                ⭐ {star} & above
              </label>
            ))}
          </div>

          {/* ✅ NEW SORT FILTER UI */}
          <div className="mb-5 text-[#18181B]">
            <h4 className="font-semibold mb-2">Sort By Price</h4>
            <label className="flex items-center gap-2 cursor-pointer mb-1">
              <input type="radio" name="sort" value="low" onChange={() => setSortOrder("low")} />
              Low to High
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="sort" value="high" onChange={() => setSortOrder("high")} />
              High to Low
            </label>
          </div>

        </div>

        {/* HOTEL CARDS */}
        <div className="w-3/4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentHotels.map((hotel) => (
              <div
                key={hotel._id}
                className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
              >
                <img
                  src={hotel.images?.[0] || ""}
                  alt={hotel.name}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <h3 className="text-lg font-semibold mt-3 text-[#18181B]">{hotel.name}</h3>
                <p className="text-sm text-[#18181B]">⭐ {hotel.star_rating} / 5</p>
                <p className="font-medium mt-1 text-[#18181B]">₹{hotel.pricePerNight} / night</p>
                <button
                  className="mt-4 w-full py-2 rounded-lg bg-[#18181B] text-white"
                  onClick={() => navigate(`/hotel/${hotel._id}`)}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>

            {/* <Pagination
            current={currentPage}
            total={totalCount}
            pageSize={limit}
            onChange={(page) => setCurrentPage(page)}
            className="mt-8 flex justify-center"
          /> */}

          {/* {totalPages > 1 && (
            <div className="flex justify-center mt-8 gap-3">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="px-4 py-2 border rounded-md text-[#18181B] disabled:opacity-40"
              >
                Prev
              </button>

              {[...Array(totalPages).keys()].map((num) => (
                <button
                  key={num}
                  onClick={() => setCurrentPage(num + 1)}
                  className={`px-4 py-2 border rounded-md ${
                    currentPage === num + 1 ? "bg-[#18181B] text-white" : "text-[#18181B]"
                  }`}
                >
                  {num + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="px-4 py-2 border rounded-md text-[#18181B] disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )} */}
        </div>

      </div>
    </div>
  );
};

export default HotelsListData;
