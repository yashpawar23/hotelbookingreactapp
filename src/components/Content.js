import React, { useEffect, useState } from "react";
import axios from "axios";
import PopularDestinations from "./PopularDestinations";
// import MoodSection from "./MoodSection";
import { useLocation } from "react-router-dom";
import MoodSection from "./MoodSections";
import FeedbackSection from "./FeedackSection";
import TopRatedHotels from "./TopRatedHotels";

const Content = () => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedMood = queryParams.get("mood");

  // Fetch Hotels
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await axios.get("http://localhost:8081/restapi/get-hotels");
        console.log(response,"response")
        setHotels(response.data || []);
        setFilteredHotels(response.data || []);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch hotel data");
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  // Apply Mood Filter
  useEffect(() => {
    if (selectedMood) {
      const moodHotels = hotels.filter(
        (hotel) =>
          (hotel.famous_for || "").toLowerCase() === selectedMood.toLowerCase()
      );
      setSelectedCity("");
      setFilteredHotels(moodHotels);
    }
  }, [selectedMood, hotels]);

  // Apply City Filter
  const handleCitySelect = (city) => {
    setSelectedCity(city);
    const cityHotels = hotels.filter(
      (hotel) => (hotel.city || "").toLowerCase() === city.toLowerCase()
    );
    setFilteredHotels(cityHotels);
  };

  if (loading) return <p className="text-center mt-5 text-lg">Loading hotels...</p>;
  if (error) return <p className="text-center mt-5 text-red-500">{error}</p>;

  return (
    <>
      <TopRatedHotels/>
      <PopularDestinations onCitySelect={handleCitySelect} />

      <MoodSection/>
      <FeedbackSection/>

      {(selectedCity || selectedMood) && (
        <section className="px-6 py-10 ">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Hotels {selectedCity ? `in ${selectedCity}` : `for ${selectedMood}`}
          </h2>

          {filteredHotels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHotels.map((hotel) => (
                <div
                  key={hotel._id}
                  className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300"
                >
                  <img
                    src={hotel.images?.[0]}
                    alt={hotel.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <h3 className="text-lg font-semibold mt-3">{hotel.name}</h3>

                  <p className="text-gray-700 font-medium mt-2">
                    ₹{hotel.pricePerNight} / night
                  </p>
                  <p className="text-sm text-gray-600 mt-1">{hotel.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-lg">No hotels found.</p>
          )}
        </section>
      )}
    </>
  );
};

export default Content;
