// src/components/MoodSection.jsx
import React from "react";
import { Carousel } from "antd";
import { useNavigate } from "react-router-dom";
import famousBg from "../assets/famousforback.png";

const moods = [
  { title: "Mountain Calling", image: "https://images.emtcontent.com/hotel-img/mountain-sec.webp" },
  { title: "Beach Vacation", image: "https://images.emtcontent.com/hotel-img/beach-sec.webp" },
  { title: "Weekend Gateway", image: "https://images.emtcontent.com/hotel-img/weekend-sec.webp" },
  { title: "Wildlife Adventure", image: "https://images.emtcontent.com/hotel-img/wildlife-tiger.webp" },
  { title: "Monsoon Magic", image: "https://images.emtcontent.com/hotel-img/monsoon-sec.webp" },
];

const MoodSection = () => {
  const navigate = useNavigate();
  let sliderRef = null;

  return (
    <section
      className="py-16 text-center bg-cover bg-center relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${famousBg})`,
      }}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">Book Hotels For Every Mood</h2>

      <div className="relative max-w-6xl mx-auto px-10">
        <button
          onClick={() => sliderRef?.prev()}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white text-black rounded-full shadow-lg w-10 h-10 flex items-center justify-center hover:scale-105 transition"
        >
          ◀
        </button>

        <Carousel
          dots={false}
          slidesToShow={3}
          slidesToScroll={1}
          infinite={true}
          ref={(ref) => (sliderRef = ref)}
          responsive={[
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 600, settings: { slidesToShow: 1 } },
          ]}
        >
          {moods.map((mood, index) => (
            <div key={index}
              className="px-4 cursor-pointer"
            onClick={() => navigate(`/famous_for/${mood.title}`)}
            >
              <div className="relative rounded-xl overflow-hidden shadow-lg group">
                <img src={mood.image} alt={mood.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute bottom-0 w-full bg-black/60 py-3">
                  <p className="text-white font-semibold text-lg">{mood.title}</p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>

        <button
          onClick={() => sliderRef?.next()}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white text-black rounded-full shadow-lg w-10 h-10 flex items-center justify-center hover:scale-105 transition"
        >
          ▶
        </button>
      </div>
    </section>
  );
};

export default MoodSection;
