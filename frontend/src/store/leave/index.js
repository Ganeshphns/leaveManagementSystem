import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// -----------------------------
// Thunk: Apply Leave
// -----------------------------
export const applyLeave = createAsyncThunk(
  "leave/applyLeave",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:5001/api/leave/apply",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          withCredentials: true,
        }
      );
      return response.data; // { success, message, leave }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to apply leave"
      );
    }
  }
);

// -----------------------------
// Thunk: Get My Leaves
// -----------------------------
export const getMyLeaves = createAsyncThunk(
  "leave/getMyLeaves",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://localhost:5001/api/leave/my", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        withCredentials: true,
      });
      return response.data; // { success, count, leaves: [] }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch leaves"
      );
    }
  }
);

// -----------------------------
// Initial State
// -----------------------------
const initialState = {
  leave: null, // single leave (from apply)
  leaves: [], // multiple leaves (from getMyLeaves)
  isLoading: false,
  error: null,
  success: false,
};

// -----------------------------
// Slice
// -----------------------------
const leaveSlice = createSlice({
  name: "leave",
  initialState,
  reducers: {
    resetLeaveState: (state) => {
      state.leave = null;
      state.leaves = [];
      state.isLoading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Apply Leave
      .addCase(applyLeave.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(applyLeave.fulfilled, (state, action) => {
        state.isLoading = false;
        state.leave = action.payload.leave; // ✅ single leave
        state.success = true;
      })
      .addCase(applyLeave.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Get My Leaves
      .addCase(getMyLeaves.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getMyLeaves.fulfilled, (state, action) => {
        state.isLoading = false;
        state.leaves = Array.isArray(action.payload.leaves)
          ? action.payload.leaves
          : []; // ✅ ensure it's always an array
      })
      .addCase(getMyLeaves.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { resetLeaveState } = leaveSlice.actions;
export default leaveSlice.reducer;
