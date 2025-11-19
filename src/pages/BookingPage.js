import { useLocation } from "react-router-dom";
import BookingForm from "../components/BookingForm";

const BookingPage = () => {
  const { state } = useLocation();
  const { hotel, adults, rooms, nights } = state;

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto mb-8">
        <h1 className="text-3xl font-bold">{hotel.name}</h1>
        <p className="text-gray-600">{hotel.city}</p>
        <p className="mt-2 text-lg font-semibold text-blue-700">
          {rooms} Room • {adults} Guests • {nights} Nights
        </p>
      </div>

      <BookingForm adultCount={adults} />
    </div>
  );
};

export default BookingPage;
