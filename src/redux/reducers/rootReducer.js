import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./authReducer";
import bookingReducer from "./bookingReducer";

const rootReducer = combineReducers({
  auth: authReducer,
   booking: bookingReducer,
});

export default rootReducer;
