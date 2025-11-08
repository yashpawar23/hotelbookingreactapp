import React from "react";

const feedbackData = [
  { 
    name: "Sophia Patel", 
    country: "India", 
    city: "Mumbai", 
    review: "I've used many booking platforms before, but none compare to the personalized experience and attention to detail that QuickStay provides.",
    rating: 5 
  },
  { 
    name: "James Carter", 
    country: "USA", 
    city: "New York", 
    review: "I've used many booking platforms before, but none compare to the personalized experience and attention to detail that QuickStay provides.",
    rating: 4 
  },
  { 
    name: "Emma Johnson", 
    country: "UK", 
    city: "London", 
    review: "I've used many booking platforms before, but none compare to the personalized experience and attention to detail that QuickStay provides.",
    rating: 5 
  },
  { 
    name: "Yuki Tanaka", 
    country: "Japan", 
    city: "Tokyo", 
    review: "I've used many booking platforms before, but none compare to the personalized experience and attention to detail that QuickStay provides.",
    rating: 4 
  }
];

const FeedbackSection = () => {
  return (
    <div className="py-16 bg-white">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-[#18181B]">What Our Guests Say</h1>
        <p className="mt-3 text-lg text-[#18181B]/80 max-w-2xl mx-auto">
          Discover why discerning travelers choose QuickStay for their luxury accommodations around the world.
        </p>
      </div>

      <div className="flex justify-center flex-wrap gap-8 px-6">
        {feedbackData.map((item, index) => (
          <div
            key={index}
            className="bg-white text-[#18181B] w-[330px] min-h-[220px] p-6 rounded-xl shadow-lg border border-gray-200"
          >
            <h2 className="text-lg font-semibold">{item.name}</h2>
            <p className="text-sm text-[#18181B]/70 mb-2">
              {item.city}, {item.country}
            </p>

            {/* ⭐ Star Rating */}
            <div className="flex items-center text-yellow-500 mb-3">
              {Array.from({ length: item.rating }).map((_, i) => (
                <span key={i} className="text-xl">★</span>
              ))}
              {Array.from({ length: 5 - item.rating }).map((_, i) => (
                <span key={i} className="text-xl text-gray-300">★</span>
              ))}
            </div>

            <p className="text-base font-medium text-[#18181B] leading-relaxed break-words">
              "{item.review}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackSection;
