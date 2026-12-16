import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../utilities/apiClient";

// Thunk: calls the API. It dispatches pending, then fulfilled or rejected.

export const fetchCars = createAsyncThunk("cars/fetchCars", async (params) => {
  const response = await api.get("/cars", { params });
  return response.data; // { cars, total } becomes action.payload in "fulfilled"
});

const carsSlice = createSlice({
  name: "cars",

  initialState: {
    list: [],
    total: 0,
    loading: true,
    error: false,
    selectedMake: "",
    sortOrder: "",
    page: 1,
  },

  reducers: {
    setSelectedMake: (state, action) => {
      state.selectedMake = action.payload;
      state.page = 1; //it nis a new filter, so go back to the first page
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
      state.page = 1;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(fetchCars.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.cars;
        state.total = action.payload.total;
      })
      .addCase(fetchCars.rejected, (state) => {
        state.loading = false;
        state.error = true;
      });
  },
});

export const { setSelectedMake, setSortOrder, setPage } = carsSlice.actions;

// Selector: reads the cars part of the store.
export const selectCars = (state) => state.cars;

export default carsSlice.reducer;
