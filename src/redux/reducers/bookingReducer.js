import { SET_BOOKING, CLEAR_BOOKING } from "../actions/bookingActions";

const initialState = {
  booking: null, // stores current guest + hotel booking info
};

export default function bookingReducer(state = initialState, action) {
  switch (action.type) {
    case SET_BOOKING:
      return { ...state, booking: action.payload };
    case CLEAR_BOOKING:
      return { ...state, booking: null };
    default:
      return state;
  }
}
