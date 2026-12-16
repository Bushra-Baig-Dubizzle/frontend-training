import { configureStore } from "@reduxjs/toolkit";
import carsReducer from "./carsSlice";

const store = configureStore({
  reducer: {
    cars: carsReducer, // available as state.cars
  },
});

export default store;
