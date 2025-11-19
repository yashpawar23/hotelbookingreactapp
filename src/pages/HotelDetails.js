// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { useDispatch, useSelector } from "react-redux";
// import { setBooking, clearBooking } from "../redux/actions/bookingActions";
// import googlepay from "../assets/google-pay.png";
// import money from "../assets/money.png";
// import { TeamOutlined } from "@ant-design/icons";

// import {
//   FaCcVisa,
//   FaCcMastercard,
//   FaUtensils,
//   FaWifi,
//   FaFireExtinguisher,
//   FaPowerOff,
//   FaDoorOpen,
//   FaClinicMedical,
//   FaRestroom,
//   FaStar,
// } from "react-icons/fa";

// const amenitiesIcons = {
//   restaurant: <FaUtensils />,
//   "free wifi": <FaWifi />,
//   "fire extinguishers": <FaFireExtinguisher />,
//   "power backup": <FaPowerOff />,
//   "front desk": <FaDoorOpen />,
//   "ground floor rooms": <FaDoorOpen />,
//   "doctor on call": <FaClinicMedical />,
//   "public restroom": <FaRestroom />,
//   "torch available": <FaFireExtinguisher />,
// };

// const HotelDetails = () => {
//   const { id } = useParams();
//   const dispatch = useDispatch();
//  const user = useSelector((state) => state.auth.user);
  

//   const [hotel, setHotel] = useState(null);
//   const [adults, setAdults] = useState(2);
//   const [child, setChild] = useState(0);
//   const [rooms, setRooms] = useState(1);
//   const [nights, setNights] = useState(1);
//   const [showBooking, setShowBooking] = useState(false);
//   const [guestDetails, setGuestDetails] = useState([]);
//   const [paymentMethod, setPaymentMethod] = useState("");
//   const [showConfirmation, setShowConfirmation] = useState(false);

//   const TAX_FEE = 120;

//   useEffect(() => {
//     axios.get(`http://localhost:8081/restapi/get-hotels`).then((res) => {
//       const match = res.data.find((h) => h._id === id);
//       setHotel(match);
//     });
//   }, [id]);

//   useEffect(() => {
//     // initialize guest details array based on adult count
//     const guests = Array.from({ length: adults }, () => ({
//       firstName: "",
//       lastName: "",
//       email: "",
//       mobile: "",
//     }));
//     setGuestDetails(guests);
//     setRooms(Math.ceil(adults / 2));
//   }, [adults]);

//   const updateCounts = (type, operation) => {
//     if (type === "adults") {
//       const newVal = operation === "+" ? adults + 1 : Math.max(1, adults - 1);
//       setAdults(newVal);
//     }
//     if (type === "child") {
//       const newVal =
//         operation === "+" ? Math.min(child + 1, 2) : Math.max(0, child - 1);
//       setChild(newVal);
//     }
//     if (type === "nights") {
//       const newVal = operation === "+" ? nights + 1 : Math.max(1, nights - 1);
//       setNights(newVal);
//     }
//   };

//   const handleGuestChange = (index, field, value) => {
//     const updatedGuests = [...guestDetails];
//     updatedGuests[index][field] = value;
//     setGuestDetails(updatedGuests);
//   };

//   const subtotal = (hotel?.pricePerNight ?? hotel?.price) * rooms * nights;
//   const total = subtotal + TAX_FEE;

//   const handleBookNow = () => {
//     setShowBooking(true);
//   };

//   const handlePaymentSelect = (method) => {
//     setPaymentMethod(method);
//   };

//   const handleConfirmBooking = async () => {
//     if (!paymentMethod) {
//       alert("Please select a payment method!");
//       return;
//     }

//     const bookingData = {
//       userId: user?._id,
//       hotelId: hotel._id,
//       hotelName: hotel.name,
//       rooms,
//       adults,
//       child,
//       nights,
//       totalAmount: total,
//       paymentMethod,
//       guests: guestDetails,
//     };

//     try {
//       // store in redux first
//       dispatch(setBooking(bookingData));

//       // API call to store in DB
//       await axios.post("http://localhost:8081/restapi/book-hotel", bookingData);

//       // show confirmation popup
//       setShowConfirmation(true);
//     } catch (error) {
//       console.error(error);
//       alert("Booking failed. Please try again!");
//     }
//   };

//   if (!hotel) return <p className="text-center mt-10 text-lg">Loading...</p>;

//   return (
//     <div className="w-full py-10 text-[#18181B] bg-white px-20">
//       <div className="flex flex-col lg:flex-row gap-10">
//         {/* LEFT SECTION */}
//         <div className="flex-1">
//           <img
//             src={hotel.images?.[0]}
//             className="w-full h-[300px] rounded-xl object-cover"
//           />
//           <div className="flex gap-4 mt-4">
//             {hotel.images?.slice(1, 3).map((img, i) => (
//               <img
//                 key={i}
//                 src={img}
//                 className="w-1/2 h-[140px] rounded-xl object-cover"
//               />
//             ))}
//           </div>

//           <p className="mt-6 text-[17px] font-semibold leading-relaxed">
//             {hotel.description}
//           </p>

//           <h3 className="text-2xl font-bold mt-10 mb-3">Amenities</h3>
//           <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//             {hotel.amenities?.map((item, i) => (
//               <div
//                 key={i}
//                 className="flex items-center gap-2 px-4 py-2 border rounded-lg shadow hover:scale-[1.03] transition"
//               >
//                 <span className="text-lg">
//                   {amenitiesIcons[item.toLowerCase()]}
//                 </span>
//                 <span className="capitalize">{item}</span>
//               </div>
//             ))}
//           </div>

//           {showBooking && (
//             <div className="mt-10">
//               <div className="flex items-center gap-3 bg-[#49B9FF80] px-4 py-2 rounded-md">
//                 <TeamOutlined />
//                 <h2 className="text-lg font-semibold text-[#18181B]">
//                   Guest Details
//                 </h2>
//               </div>

//               {Array.from({ length: rooms }).map((_, roomIndex) => {
//                 const start = roomIndex * 2;
//                 const end = Math.min(start + 2, adults);
//                 const labelCount = Math.max(0, end - start);
//                 const adultLabels = Array.from(
//                   { length: labelCount },
//                   (_, i) => `Adult ${start + i + 1}`
//                 );

//                 return (
//                   <div
//                     key={roomIndex}
//                     className="mb-6 border rounded-lg p-4 mt-4"
//                   >
//                     <div className="flex items-center gap-3 mb-4">
//                       <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-200 text-[#18181B] font-medium">
//                         {roomIndex + 1}
//                       </div>
//                       <h3 className="font-medium text-gray-700 text-lg">
//                         Room {roomIndex + 1}
//                       </h3>
//                     </div>

//                     {adultLabels.length > 0 && (
//                       <p className="text-sm text-gray-500 font-medium mb-2">
//                         {adultLabels.join(" & ")}
//                       </p>
//                     )}

//                     {guestDetails
//                       .slice(start, start + labelCount)
//                       .map((guest, i) => (
//                         <div key={i} className="grid grid-cols-2 gap-4 mt-3">
//                           <input
//                             value={guest.firstName}
//                             onChange={(e) =>
//                               handleGuestChange(start + i, "firstName", e.target.value)
//                             }
//                             className="border p-2 rounded focus:outline-blue-400"
//                             placeholder="First Name"
//                           />
//                           <input
//                             value={guest.lastName}
//                             onChange={(e) =>
//                               handleGuestChange(start + i, "lastName", e.target.value)
//                             }
//                             className="border p-2 rounded focus:outline-blue-400"
//                             placeholder="Last Name"
//                           />
//                           <input
//                             value={guest.email}
//                             onChange={(e) =>
//                               handleGuestChange(start + i, "email", e.target.value)
//                             }
//                             className="border p-2 rounded focus:outline-blue-400"
//                             placeholder="Email"
//                           />
//                           <input
//                             value={guest.mobile}
//                             onChange={(e) =>
//                               handleGuestChange(start + i, "mobile", e.target.value)
//                             }
//                             className="border p-2 rounded focus:outline-blue-400"
//                             placeholder="Mobile No"
//                           />
//                         </div>
//                       ))}
//                   </div>
//                 );
//               })}

//               {/* PAYMENT */}
//               <div className="mt-6">
//                 <h2 className="text-lg font-bold mb-3">Select Payment Method</h2>
//                 <div className="flex flex-col gap-4 mb-4">
//                   <div
//                     className={`flex items-center gap-6 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition ${
//                       paymentMethod === "gpay" ? "bg-gray-200" : ""
//                     }`}
//                     onClick={() => handlePaymentSelect("gpay")}
//                   >
//                     <div className="w-14 flex justify-center">
//                       <img
//                         src={googlepay}
//                         className="h-10 w-10 object-contain"
//                         alt="gpay"
//                       />
//                     </div>
//                     <p className="text-[16px] font-medium">Google Pay</p>
//                   </div>

//                   <div
//                     className={`flex items-center gap-6 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition ${
//                       paymentMethod === "card" ? "bg-gray-200" : ""
//                     }`}
//                     onClick={() => handlePaymentSelect("card")}
//                   >
//                     <div className="w-14 flex justify-center">
//                       <div className="flex gap-1 items-center">
//                         <FaCcVisa size={32} className="text-blue-600" />
//                         <FaCcMastercard size={32} className="text-red-600" />
//                       </div>
//                     </div>
//                     <p className="text-[16px] font-medium">Card Payment</p>
//                   </div>

//                   <div
//                     className={`flex items-center gap-6 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition ${
//                       paymentMethod === "cash" ? "bg-gray-200" : ""
//                     }`}
//                     onClick={() => handlePaymentSelect("cash")}
//                   >
//                     <div className="w-14 flex justify-center">
//                       <img
//                         src={money}
//                         className="h-10 w-10 object-contain"
//                         alt="cash"
//                       />
//                     </div>
//                     <p className="text-[16px] font-medium">Cash Payment</p>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg"
//                 onClick={handleConfirmBooking}
//               >
//                 Confirm Payment
//               </button>
//             </div>
//           )}
//         </div>

//         {/* RIGHT SECTION */}
//         <div className="w-full lg:w-[420px] border rounded-xl p-6 shadow-lg bg-white">
//           <h2 className="text-2xl font-bold">{hotel.name}</h2>
//           <p className="text-sm text-gray-600 mb-2">
//             Executive Room • {adults + child} x Guest | {rooms} x Room
//           </p>
//           <p className="flex items-center gap-2 text-lg font-semibold mb-3">
//             <FaStar className="text-yellow-500" /> {hotel.star_rating} / 5
//           </p>

//           {/* COUNTERS */}
//           {[
//             { label: "Adults", type: "adults", count: adults },
//             { label: "Child", type: "child", count: child },
//             { label: "Nights", type: "nights", count: nights },
//           ].map((item) => (
//             <div
//               key={item.type}
//               className="flex justify-between items-center py-2"
//             >
//               <span>{item.label}</span>
//               <div className="flex items-center gap-2">
//                 <button
//                   onClick={() => updateCounts(item.type, "-")}
//                   className="w-7 h-7 bg-[#18181B] text-white rounded"
//                 >
//                   -
//                 </button>
//                 <span>{item.count}</span>
//                 <button
//                   onClick={() => updateCounts(item.type, "+")}
//                   className="w-7 h-7 bg-[#18181B] text-white rounded"
//                 >
//                   +
//                 </button>
//               </div>
//             </div>
//           ))}

//           {/* PRICE */}
//           <div className="mt-6 p-4 border rounded-lg bg-[#F3F6FF]">
//             <p>
//               {rooms} Room x {nights} Night
//             </p>
//             <p className="font-semibold">₹ {subtotal.toLocaleString()}</p>
//             <p className="mt-2 text-sm">Taxes & Fees</p>
//             <p className="font-semibold">₹ {TAX_FEE}</p>
//             <p className="text-lg font-bold text-red-600 mt-3">
//               Grand Total: ₹ {total.toLocaleString()}
//             </p>
//           </div>

//           {!showBooking && (
//             <button
//               className="mt-6 w-full bg-[#18181B] text-white py-3 rounded-lg"
//               onClick={handleBookNow}
//             >
//               Book Now
//             </button>
//           )}
//         </div>
//       </div>

//       {/* CONFIRMATION MODAL */}
//       {showConfirmation && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-[400px] text-center">
//             <h2 className="text-2xl font-bold mb-4">Booking Confirmed!</h2>
//             <p className="mb-4">
//               Your hotel booking has been successfully completed.
//             </p>
//             <button
//               className="mt-2 bg-green-600 text-white py-2 px-4 rounded"
//               onClick={() => {
//                 setShowConfirmation(false);
//                 setShowBooking(false);
//                 dispatch(clearBooking());
//               }}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default HotelDetails;

































// // import React, { useState, useEffect } from "react";
// // import { useParams } from "react-router-dom";
// // import axios from "axios";
// // import googlepay from "../assets/google-pay.png";
// // import money from "../assets/money.png";
// // import { TeamOutlined } from "@ant-design/icons";

// // import {
// //   FaCcVisa,
// //   FaCcMastercard,
// //   FaUtensils,
// //   FaWifi,
// //   FaFireExtinguisher,
// //   FaPowerOff,
// //   FaDoorOpen,
// //   FaClinicMedical,
// //   FaRestroom,
// //   FaStar,
// // } from "react-icons/fa";

// // const amenitiesIcons = {
// //   restaurant: <FaUtensils />,
// //   "free wifi": <FaWifi />,
// //   "fire extinguishers": <FaFireExtinguisher />,
// //   "power backup": <FaPowerOff />,
// //   "front desk": <FaDoorOpen />,
// //   "ground floor rooms": <FaDoorOpen />,
// //   "doctor on call": <FaClinicMedical />,
// //   "public restroom": <FaRestroom />,
// //   "torch available": <FaFireExtinguisher />,
// // };

// // const HotelDetails = () => {
// //   const { id } = useParams();
// //   const [hotel, setHotel] = useState(null);

// //   const [adults, setAdults] = useState(2);
// //   const [child, setChild] = useState(0);
// //   const [rooms, setRooms] = useState(1);
// //   const [nights, setNights] = useState(1);
// //   const [showBooking, setShowBooking] = useState(false);

// //   const TAX_FEE = 120;

// //   useEffect(() => {
// //     axios.get(`http://localhost:8081/restapi/get-hotels`).then((res) => {
// //       const match = res.data.find((h) => h._id === id);
// //       setHotel(match);
// //     });
// //   }, [id]);

// //   const updateCounts = (type, operation) => {
// //     if (type === "adults") {
// //       const newVal = operation === "+" ? adults + 1 : Math.max(2, adults - 1);
// //       setAdults(newVal);
// //       setRooms(Math.ceil(newVal / 2));
// //     }

// //     if (type === "child") {
// //       const newVal =
// //         operation === "+" ? Math.min(child + 1, 2) : Math.max(0, child - 1);
// //       setChild(newVal);
// //     }

// //     if (type === "nights") {
// //       const newVal = operation === "+" ? nights + 1 : Math.max(1, nights - 1);
// //       setNights(newVal);
// //     }
// //   };

// //   if (!hotel) return <p className="text-center mt-10 text-lg">Loading...</p>;

// //   const subtotal = (hotel.pricePerNight ?? hotel.price) * rooms * nights;
// //   const total = subtotal + TAX_FEE;

// //   const guestFields = Array.from({ length: adults }, () => ({
// //     firstName: "",
// //     lastName: "",
// //     email: "",
// //     mobile: "",
// //   }));

// //   return (
// //     <div className="w-full py-10 text-[#18181B] bg-white px-20">
// //       <div className="flex flex-col lg:flex-row gap-10">
// //         {/* LEFT SECTION */}
// //         <div className="flex-1">
// //           {/* IMAGES */}
// //           <img
// //             src={hotel.images?.[0]}
// //             className="w-full h-[300px] rounded-xl object-cover"
// //           />
// //           <div className="flex gap-4 mt-4">
// //             {hotel.images?.slice(1, 3).map((img, i) => (
// //               <img
// //                 key={i}
// //                 src={img}
// //                 className="w-1/2 h-[140px] rounded-xl object-cover"
// //               />
// //             ))}
// //           </div>

// //           {/* DESCRIPTION */}
// //           <p className="mt-6 text-[17px] font-semibold leading-relaxed">
// //             {hotel.description}
// //           </p>

// //           {/* AMENITIES */}
// //           <h3 className="text-2xl font-bold mt-10 mb-3">Amenities</h3>
// //           <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
// //             {hotel.amenities?.map((item, i) => (
// //               <div
// //                 key={i}
// //                 className="flex items-center gap-2 px-4 py-2 border rounded-lg shadow hover:scale-[1.03] transition"
// //               >
// //                 <span className="text-lg">
// //                   {amenitiesIcons[item.toLowerCase()]}
// //                 </span>
// //                 <span className="capitalize">{item}</span>
// //               </div>
// //             ))}
// //           </div>

// //           {showBooking && (
// //             <div className="mt-10">
// //               {/* Header */}
// //               <div className="flex items-center gap-3 bg-[#49B9FF80] px-4 py-2 rounded-md">
// //                 {/* Replace guestIcon with whatever icon/image you use */}
// //                 <TeamOutlined />
// //                 <h2 className="text-lg font-semibold text-[#18181B]">
// //                   Guest Details
// //                 </h2>
// //               </div>

// //               {Array.from({ length: rooms }).map((_, roomIndex) => {
// //                 const start = roomIndex * 2; // zero-based index of first guest for this room
// //                 const end = Math.min(start + 2, adults); // exclusive upper bound but here used as count
// //                 // Build labels for this room dynamically from available adults
// //                 const labelCount = Math.max(0, end - start);
// //                 const adultLabels = Array.from(
// //                   { length: labelCount },
// //                   (_, i) => `Adult ${start + i + 1}`
// //                 );

// //                 return (
// //                   <div
// //                     key={roomIndex}
// //                     className="mb-6 border rounded-lg p-4 mt-4"
// //                   >
// //                     {/* Room Badge */}
// //                     <div className="flex items-center gap-3 mb-4">
// //                       <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-200 text-[#18181B] font-medium">
// //                         {roomIndex + 1}
// //                       </div>
// //                       <h3 className="font-medium text-gray-700 text-lg">
// //                         Room {roomIndex + 1}
// //                       </h3>
// //                     </div>

// //                     {/* Dynamic Adult labels */}
// //                     {adultLabels.length > 0 && (
// //                       <p className="text-sm text-gray-500 font-medium mb-2">
// //                         {/* join with ' & ' to match existing look; will produce single entry when only one adult */}
// //                         {adultLabels.join(" & ")}
// //                       </p>
// //                     )}

// //                     {/* Guest Fields */}
// //                     {guestFields
// //                       .slice(start, start + labelCount)
// //                       .map((_, i) => (
// //                         <div key={i} className="grid grid-cols-2 gap-4 mt-3">
// //                           <input
// //                             className="border p-2 rounded focus:outline-blue-400"
// //                             placeholder="First Name"
// //                           />
// //                           <input
// //                             className="border p-2 rounded focus:outline-blue-400"
// //                             placeholder="Last Name"
// //                           />
// //                           <input
// //                             className="border p-2 rounded focus:outline-blue-400"
// //                             placeholder="Email"
// //                           />
// //                           <input
// //                             className="border p-2 rounded focus:outline-blue-400"
// //                             placeholder="Mobile No"
// //                           />
// //                         </div>
// //                       ))}
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           )}
// //         </div>

// //         {/* RIGHT SECTION */}
// //         <div className="w-full lg:w-[420px] border rounded-xl p-6 shadow-lg bg-white">
// //           <h2 className="text-2xl font-bold">{hotel.name}</h2>
// //           <p className="text-sm text-gray-600 mb-2">
// //             Executive Room • {adults + child} x Guest | {rooms} x Room
// //           </p>
// //           <p className="flex items-center gap-2 text-lg font-semibold mb-3">
// //             <FaStar className="text-yellow-500" /> {hotel.star_rating} / 5
// //           </p>

// //           {/* COUNTERS */}
// //           {[
// //             { label: "Adults", type: "adults", count: adults },
// //             { label: "Child", type: "child", count: child },
// //             { label: "Nights", type: "nights", count: nights },
// //           ].map((item) => (
// //             <div
// //               key={item.type}
// //               className="flex justify-between items-center py-2"
// //             >
// //               <span>{item.label}</span>
// //               <div className="flex items-center gap-2">
// //                 <button
// //                   onClick={() => updateCounts(item.type, "-")}
// //                   className="w-7 h-7 bg-[#18181B] text-white rounded"
// //                 >
// //                   -
// //                 </button>
// //                 <span>{item.count}</span>
// //                 <button
// //                   onClick={() => updateCounts(item.type, "+")}
// //                   className="w-7 h-7 bg-[#18181B] text-white rounded"
// //                 >
// //                   +
// //                 </button>
// //               </div>
// //             </div>
// //           ))}

// //           {/* PRICE */}
// //           <div className="mt-6 p-4 border rounded-lg bg-[#F3F6FF]">
// //             <p>
// //               {rooms} Room x {nights} Night
// //             </p>
// //             <p className="font-semibold">₹ {subtotal.toLocaleString()}</p>

// //             <p className="mt-2 text-sm">Taxes & Fees</p>
// //             <p className="font-semibold">₹ {TAX_FEE}</p>

// //             <p className="text-lg font-bold text-red-600 mt-3">
// //               Grand Total: ₹ {total.toLocaleString()}
// //             </p>
// //           </div>

// //           {/* PAYMENT SECTION */}
// //           {showBooking && (
// //             <div className="mt-6">
// //               <h2 className="text-lg font-bold mb-3">Select Payment Method</h2>

// //               <div className="flex flex-col gap-4 mb-4">
// //                 {/* Online Payment */}
// //                 <div
// //                   className="flex items-center gap-6 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition"
// //                   // onClick={() => handlePaymentSelect("online")}
// //                 >
// //                   <div className="w-14 flex justify-center">
// //                     <img
// //                       src={googlepay}
// //                       className="h-10 w-10 object-contain"
// //                       alt="gpay"
// //                     />
// //                   </div>
// //                   <p className="text-[16px] font-medium">Online Payment</p>
// //                 </div>

// //                 {/* Card Payment */}
// //                 <div
// //                   className="flex items-center gap-6 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition"
// //                   // onClick={() => handlePaymentSelect("card")}
// //                 >
// //                   <div className="w-14 flex justify-center">
// //                     <div className="flex gap-1 items-center">
// //                       <FaCcVisa size={32} className="text-blue-600" />
// //                       <FaCcMastercard size={32} className="text-red-600" />
// //                     </div>
// //                   </div>
// //                   <p className="text-[16px] font-medium">Card Payment</p>
// //                 </div>

// //                 {/* Cash Payment */}
// //                 <div
// //                   className="flex items-center gap-6 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition"
// //                   // onClick={() => handlePaymentSelect("cash")}
// //                 >
// //                   <div className="w-14 flex justify-center">
// //                     <img
// //                       src={money}
// //                       className="h-10 w-10 object-contain"
// //                       alt="cash"
// //                     />
// //                   </div>
// //                   <p className="text-[16px] font-medium">Cash Payment</p>
// //                 </div>
// //               </div>
// //             </div>
// //           )}
// //           <div className="flex gap-2 ">
// //             {showBooking ? (
// //               <button
// //                 className="mt-6 w-full bg-gray-200 text-[#18181B] py-2 rounded-lg hover:bg-gray-300 transition"
// //                 onClick={() => setShowBooking(false)}
// //               >
// //                 Cancel
// //               </button>
// //             ) : (
// //               ""
// //             )}
// //             <button
// //               className="mt-6 w-full bg-[#18181B] text-white py-3 rounded-lg"
// //               onClick={() => setShowBooking(true)}
// //             >
// //               {showBooking ? "Confirm Payment" : "Book Now"}
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default HotelDetails;



import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/actions/authActions";

import googlepay from "../assets/google-pay.png";
import money from "../assets/money.png";
import { TeamOutlined } from "@ant-design/icons";

import {
  FaCcVisa,
  FaCcMastercard,
  FaUtensils,
  FaWifi,
  FaFireExtinguisher,
  FaPowerOff,
  FaDoorOpen,
  FaClinicMedical,
  FaRestroom,
  FaStar,
} from "react-icons/fa";

const amenitiesIcons = {
  restaurant: <FaUtensils />,
  "free wifi": <FaWifi />,
  "fire extinguishers": <FaFireExtinguisher />,
  "power backup": <FaPowerOff />,
  "front desk": <FaDoorOpen />,
  "ground floor rooms": <FaDoorOpen />,
  "doctor on call": <FaClinicMedical />,
  "public restroom": <FaRestroom />,
  "torch available": <FaFireExtinguisher />,
};

const HotelDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  console.log(user,"user---")

  const [hotel, setHotel] = useState(null);
  const [adults, setAdults] = useState(1);
  const [child, setChild] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [nights, setNights] = useState(1);
  const [showBooking, setShowBooking] = useState(false);
  const [guestDetails, setGuestDetails] = useState([]);
  const [paymentMode, setPaymentMode] = useState("");

  const TAX_FEE = 120;

  useEffect(() => {
    axios.get(`http://localhost:8081/restapi/get-hotels`).then((res) => {
      const match = res.data.find((h) => h._id === id);
      setHotel(match);
    });
  }, [id]);

  useEffect(() => {
    setRooms(Math.ceil(adults / 2));
    // initialize guestDetails array
    setGuestDetails(
      Array.from({ length: adults }, () => ({
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
      }))
    );
  }, [adults]);

  const updateCounts = (type, operation) => {
    if (type === "adults") {
      const newVal = operation === "+" ? adults + 1 : Math.max(1, adults - 1);
      setAdults(newVal);
    }
    if (type === "child") {
      const newVal =
        operation === "+" ? Math.min(child + 1, 2) : Math.max(0, child - 1);
      setChild(newVal);
    }
    if (type === "nights") {
      const newVal = operation === "+" ? nights + 1 : Math.max(1, nights - 1);
      setNights(newVal);
    }
  };

  const handleGuestChange = (index, field, value) => {
    const updated = [...guestDetails];
    updated[index][field] = value;
    setGuestDetails(updated);
  };

  const handlePayment = async () => {
    if (!paymentMode) return alert("Please select payment mode");

    const bookingData = {
      userId: user?.id,
      hotelId: hotel._id,
      hotelName: hotel.name,
      rooms,
      nights,
      adults,
      child,
      guestDetails,
      totalPrice: (hotel.pricePerNight ?? hotel.price) * rooms * nights + TAX_FEE,
      paymentMode,
    };

    try {
     const res =  await axios.post("http://localhost:8081/book-hotel", bookingData);

     console.log(res,"=----")
      alert("Payment Completed & Hotel Booked Successfully!");
      setShowBooking(false);
    } catch (err) {
      console.error(err);
      alert("Booking failed. Try again!");
    }
  };

  if (!hotel) return <p className="text-center mt-10 text-lg">Loading...</p>;

  const subtotal = (hotel.pricePerNight ?? hotel.price) * rooms * nights;
  const total = subtotal + TAX_FEE;

  return (
    <div className=" py-10 text-[#18181B] !bg-white px-20 mt-16">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* LEFT SECTION */}
        <div className="flex-1">
          <img
            src={hotel.images?.[0]}
            className="w-full h-[300px] rounded-xl object-cover"
          />
          <div className="flex gap-4 mt-4">
            {hotel.images?.slice(1, 3).map((img, i) => (
              <img
                key={i}
                src={img}
                className="w-1/2 h-[140px] rounded-xl object-cover"
              />
            ))}
          </div>

          <p className="mt-6 text-[17px] font-semibold leading-relaxed">
            {hotel.description}
          </p>

          <h3 className="text-2xl font-bold mt-10 mb-3">Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {hotel.amenities?.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 border rounded-lg shadow hover:scale-[1.03] transition"
              >
                <span className="text-lg">
                  {amenitiesIcons[item.toLowerCase()]}
                </span>
                <span className="capitalize">{item}</span>
              </div>
            ))}
          </div>

          {showBooking && (
            <div className="mt-10">
              <div className="flex items-center gap-3 bg-[#49B9FF80] px-4 py-2 rounded-md">
                <TeamOutlined />
                <h2 className="text-lg font-semibold text-[#18181B]">
                  Guest Details
                </h2>
              </div>

              {Array.from({ length: rooms }).map((_, roomIndex) => {
                const start = roomIndex * 2;
                const end = Math.min(start + 2, adults);
                const labelCount = Math.max(0, end - start);
                const adultLabels = Array.from(
                  { length: labelCount },
                  (_, i) => `Adult ${start + i + 1}`
                );

                return (
                  <div key={roomIndex} className="mb-6 border rounded-lg p-4 mt-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-200 text-[#18181B] font-medium">
                        {roomIndex + 1}
                      </div>
                      <h3 className="font-medium text-gray-700 text-lg">
                        Room {roomIndex + 1}
                      </h3>
                    </div>

                    {adultLabels.length > 0 && (
                      <p className="text-sm text-gray-500 font-medium mb-2">
                        {adultLabels.join(" & ")}
                      </p>
                    )}

                    {guestDetails.slice(start, start + labelCount).map((guest, i) => (
                      <div key={i} className="grid grid-cols-2 gap-4 mt-3">
                        <input
                          className="border p-2 rounded focus:outline-blue-400"
                          placeholder="First Name"
                          value={guest.firstName}
                          onChange={(e) =>
                            handleGuestChange(start + i, "firstName", e.target.value)
                          }
                        />
                        <input
                          className="border p-2 rounded focus:outline-blue-400"
                          placeholder="Last Name"
                          value={guest.lastName}
                          onChange={(e) =>
                            handleGuestChange(start + i, "lastName", e.target.value)
                          }
                        />
                        <input
                          className="border p-2 rounded focus:outline-blue-400"
                          placeholder="Email"
                          value={guest.email}
                          onChange={(e) =>
                            handleGuestChange(start + i, "email", e.target.value)
                          }
                        />
                        <input
                          className="border p-2 rounded focus:outline-blue-400"
                          placeholder="Mobile No"
                          value={guest.mobile}
                          onChange={(e) =>
                            handleGuestChange(start + i, "mobile", e.target.value)
                          }
                        />
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="w-full lg:w-[420px] border rounded-xl p-6 shadow-lg bg-white">
          <h2 className="text-2xl font-bold">{hotel.name}</h2>
          <p className="text-sm text-gray-600 mb-2">
            Executive Room • {adults + child} x Guest | {rooms} x Room
          </p>
          <p className="flex items-center gap-2 text-lg font-semibold mb-3">
            <FaStar className="text-yellow-500" /> {hotel.star_rating} / 5
          </p>

          {/* COUNTERS */}
          {[
            { label: "Adults", type: "adults", count: adults },
            { label: "Child", type: "child", count: child },
            { label: "Nights", type: "nights", count: nights },
          ].map((item) => (
            <div
              key={item.type}
              className="flex justify-between items-center py-2"
            >
              <span>{item.label}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateCounts(item.type, "-")}
                  className="w-7 h-7 bg-[#18181B] text-white rounded"
                >
                  -
                </button>
                <span>{item.count}</span>
                <button
                  onClick={() => updateCounts(item.type, "+")}
                  className="w-7 h-7 bg-[#18181B] text-white rounded"
                >
                  +
                </button>
              </div>
            </div>
          ))}

          {/* PRICE */}
          <div className="mt-6 p-4 border rounded-lg bg-[#F3F6FF]">
            <p>
              {rooms} Room x {nights} Night
            </p>
            <p className="font-semibold">₹ {subtotal.toLocaleString()}</p>

            <p className="mt-2 text-sm">Taxes & Fees</p>
            <p className="font-semibold">₹ {TAX_FEE}</p>

            <p className="text-lg font-bold text-red-600 mt-3">
              Grand Total: ₹ {total.toLocaleString()}
            </p>
          </div>

          {/* PAYMENT SECTION */}
          {showBooking && (
            <div className="mt-6">
              <h2 className="text-lg font-bold mb-3">Select Payment Method</h2>

              <div className="flex flex-col gap-4 mb-4">
                <div
                  className={`flex items-center gap-6 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition ${
                    paymentMode === "gpay" ? "bg-gray-200" : ""
                  }`}
                  onClick={() => setPaymentMode("gpay")}
                >
                  <div className="w-14 flex justify-center">
                    <img src={googlepay} className="h-10 w-10 object-contain" alt="gpay" />
                  </div>
                  <p className="text-[16px] font-medium">Online Payment</p>
                </div>

                <div
                  className={`flex items-center gap-6 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition ${
                    paymentMode === "card" ? "bg-gray-200" : ""
                  }`}
                  onClick={() => setPaymentMode("card")}
                >
                  <div className="w-14 flex justify-center">
                    <div className="flex gap-1 items-center">
                      <FaCcVisa size={32} className="text-blue-600" />
                      <FaCcMastercard size={32} className="text-red-600" />
                    </div>
                  </div>
                  <p className="text-[16px] font-medium">Card Payment</p>
                </div>

                <div
                  className={`flex items-center gap-6 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition ${
                    paymentMode === "cash" ? "bg-gray-200" : ""
                  }`}
                  onClick={() => setPaymentMode("cash")}
                >
                  <div className="w-14 flex justify-center">
                    <img src={money} className="h-10 w-10 object-contain" alt="cash" />
                  </div>
                  <p className="text-[16px] font-medium">Cash Payment</p>
                </div>
              </div>
            </div>
          )}

          {/* BOOK / CANCEL BUTTONS */}
          <div className="flex gap-2">
            {showBooking ? (
              <button
                className="mt-6 w-full bg-gray-200 text-[#18181B] py-2 rounded-lg hover:bg-gray-300 transition"
                onClick={() => setShowBooking(false)}
              >
                Cancel
              </button>
            ) : (
              ""
            )}
            <button
              className="mt-6 w-full bg-[#18181B] text-white py-3 rounded-lg"
              onClick={() => (showBooking ? handlePayment() : setShowBooking(true))}
            >
              {showBooking ? "Confirm Payment" : "Book Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
