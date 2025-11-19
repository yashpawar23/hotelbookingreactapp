export const SET_BOOKING = "SET_BOOKING";
export const CLEAR_BOOKING = "CLEAR_BOOKING";

export const setBooking = (bookingData) => ({
  type: SET_BOOKING,
  payload: bookingData,
});

export const clearBooking = () => ({
  type: CLEAR_BOOKING,
});
