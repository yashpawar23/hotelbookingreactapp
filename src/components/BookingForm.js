import React, { useState, useEffect } from "react";

const BookingForm = ({ adultCount }) => {
  const rooms = Math.ceil(adultCount / 2);
  const [guestDetails, setGuestDetails] = useState([]);

  useEffect(() => {
    const arr = Array.from({ length: adultCount }, () => ({
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
    }));
    setGuestDetails(arr);
  }, [adultCount]);

  const handleChange = (index, field, value) => {
    const updated = [...guestDetails];
    updated[index][field] = value;
    setGuestDetails(updated);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-sm rounded-lg">

      <h2 className="text-xl font-semibold mb-4 text-blue-700">Choose Payment Method</h2>

      <div className="flex gap-4 mb-8">
        <button className="flex-1 border p-3 rounded-lg hover:bg-blue-50">GPay</button>
        <button className="flex-1 border p-3 rounded-lg hover:bg-blue-50">PhonePe</button>
        <button className="flex-1 border p-3 rounded-lg hover:bg-blue-50">Card</button>
      </div>

      <h2 className="text-xl font-semibold text-blue-700 mb-4">Guest Details</h2>

      {Array.from({ length: rooms }).map((_, roomIndex) => {
        const start = roomIndex * 2;
        const end = Math.min(start + 2, adultCount);

        return (
          <div key={roomIndex} className="mb-6 border-b pb-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Room {roomIndex + 1}
            </h3>

            {guestDetails.slice(start, end).map((_, guestIndex) => {
              const index = start + guestIndex;

              return (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input className="border p-2 rounded" placeholder="First Name" onChange={(e) => handleChange(index, "firstName", e.target.value)} />
                  <input className="border p-2 rounded" placeholder="Last Name" onChange={(e) => handleChange(index, "lastName", e.target.value)} />
                  <input className="border p-2 rounded" placeholder="Email" onChange={(e) => handleChange(index, "email", e.target.value)} />
                  <input className="border p-2 rounded" placeholder="Mobile No" onChange={(e) => handleChange(index, "mobile", e.target.value)} />
                </div>
              );
            })}
          </div>
        );
      })}

      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg w-full font-semibold">
        Proceed to Review Booking
      </button>
    </div>
  );
};

export default BookingForm;
