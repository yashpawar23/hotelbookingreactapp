import React from 'react';
import { Route, Routes } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import HoteslListData from '../pages/HoteslListData';
import Experience from '../pages/Experience';
import About from '../pages/About';
import MainLayout from '../layouts/MainLayout';
import HotelDetails from '../pages/HotelDetails';
import BookingPage from '../pages/BookingPage';
import BookedHotels from '../accountInfoPages/BookedHotels';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/hotels" element={<HoteslListData />} />
        <Route path="/city/:city" element={<HoteslListData />} />
        <Route path="/famous_for/:famous_for" element={<HoteslListData />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />  {/* ✅ NEW */}
        <Route path="/experience" element={<Experience />} />
        <Route path="/about" element={<About />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/booked" element={<BookedHotels />} />

      </Route>
    </Routes>
  );
};

export default AppRoutes;
