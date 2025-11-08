    import React, { useEffect, useState } from "react";
    import { FaCircle } from "react-icons/fa";

    const BookedHotels = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        // Fetch user's bookings here
        // For now using temporary dummy data
        setBookings([
        {
            id: 1,
            hotelName: "The Taj Palace",
            location: "Mumbai, Maharashtra",
            guests: 3,
            checkIn: "September 20, 2025",
            checkOut: "September 26, 2025",
            amount: 14500,
            status: "paid", // or "unpaid"
            image:
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=60",
        },
        {
            id: 2,
            hotelName: "Leela Beach Resort",
            location: "Goa",
            guests: 2,
            checkIn: "October 10, 2025",
            checkOut: "October 14, 2025",
            amount: 9000,
            status: "unpaid",
            image:
            "https://images.unsplash.com/photo-1551918120-9739cb430c6b?auto=format&fit=crop&w=600&q=60",
        },
        ]);
    }, []);

    return (
        <div className="pt-[100px] w-full px-10 bg-[#FFF]">
        {/* Heading */}
        <h1 className=" text-[#18181B] font-playfair font-medium text-[40px] leading-[57px] tracking-normal align-middle mb-6">My Bookings</h1>
        <p className="text-[#6B7280E5] font-inter font-medium text-[16px] leading-[100%] tracking-normal align-middle mb-14">
            Easily manage your past, current, and upcoming hotel reservations in one
            place. Plan your trips seamlessly with just a few clicks.
        </p>

        {/* Table Header */}
        <div className="grid grid-cols-3 text-[#18181B] font-semibold border-b pb-3">
            <p className="font-inter font-medium text-[16px] leading-[57px] tracking-normal align-middle">Hotel</p>
            <p className="font-inter font-medium text-[16px] leading-[57px] tracking-normal align-middle">Date & Timing</p>
            <p className="font-inter font-medium text-[16px] leading-[57px] tracking-normal align-middle">Amount</p>
        </div>

        {/* Booking List */}
        {bookings.map((b, index) => (
            <div
            key={b.id}
            className="grid grid-cols-3 py-6 border-b items-center"
            >
            {/* Column 1: Hotel Info */}
            <div className="flex gap-4">
                <img
                src={b.image}
                alt={b.hotelName}
                className="w-32 h-24 rounded-md object-cover"
                />
                <div className="flex flex-col justify-between">
                <h2 className="text-lg font-semibold text-[#18181B]">{b.hotelName}</h2>
                <p className="text-sm text-[#18181B]">{b.location}</p>
                <p className="text-sm font-medium text-[#18181B]">
                    Guests: {b.guests} | Total: ₹{b.amount}
                </p>
                </div>
            </div>

            {/* Column 2: Dates */}
            <div className="text-center text-sm">
                <p className="text-[#18181B]">
                <span className="font-semibold mr-1 text-[#18181B]">Check-In:</span> {b.checkIn}
                </p>
                <p className="text-[#18181B]">
                <span className="font-semibold mr-1 text-[#18181B]">Check-Out:</span> {b.checkOut}
                </p>
            </div>

            {/* Column 3: Amount & Status */}
            <div className="text-right font-semibold flex justify-end items-center gap-2">
                <FaCircle
                size={10}
                className={b.status === "paid" ? "text-green-500" : "text-red-500"}
                />
                <p
                className={
                    b.status === "paid"
                    ? "text-green-600"
                    : "text-red-600"
                    
                }
                >
                {b.status === "paid" ? `Paid ` : "Unpaid"}
                </p>
            </div>
            </div>
        ))}
        </div>
    );
    };

    export default BookedHotels;
