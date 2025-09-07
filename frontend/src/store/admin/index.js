import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Base URL (adjust according to your backend)
// const API_URL = "http://localhost:5001/api/admin";
import BASE_URL from "../../config/baseURL.js";

const API_URL = `${BASE_URL}/admin`;


// ----------------------
// Thunks
// ----------------------

// 1. Get leaves by department and date
export const fetchLeavesByDepartmentAndDate = createAsyncThunk(
  "leave/fetchLeavesByDepartmentAndDate",
  async ({ departmentId, date }, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `${API_URL}/department-leaves?departmentId=${departmentId}&date=${date}`
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// 2. Approve or reject leave
export const updateLeaveStatus = createAsyncThunk(
  "leave/updateLeaveStatus",
  async ({ leaveId, status, teacherId }, { rejectWithValue }) => {
    try {
      console.log("thunk called");
      // console.log("updateLeaveStatus called with:", req.params.leaveId, req.body);
 console.log("updateLeaveStatus called with:", { leaveId, status, teacherId });
      console.log("Calling:", `${API_URL}/update/${leaveId}`, { status, teacherId });

      
      const res = await axios.patch(`${API_URL}/update/${leaveId}`, {
        status,
        teacherId,
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// 3. Get approved leaves by department and date
export const fetchApprovedLeaves = createAsyncThunk(
  "leave/fetchApprovedLeaves",
  async ({ departmentId, date }, { rejectWithValue }) => {
    try {
      console.log("fetchApprovedLeaves called with:", { departmentId, date });
      
      const res = await axios.get(
        `${API_URL}/approved-leaves?departmentId=${departmentId}&date=${date}`
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const leaveSlice = createSlice({
  name: "leave",
  initialState: {
    leaves: [],
    approvedLeaves: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // --------------------------
      // Fetch leaves by department/date
      // --------------------------
      .addCase(fetchLeavesByDepartmentAndDate.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeavesByDepartmentAndDate.fulfilled, (state, action) => {
        state.loading = false;
        state.leaves = action.payload;
      })
      .addCase(fetchLeavesByDepartmentAndDate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --------------------------
      // Update leave status
      // --------------------------
      .addCase(updateLeaveStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateLeaveStatus.fulfilled, (state, action) => {
        state.loading = false;
        // update specific leave in state
        const index = state.leaves.findIndex(
          (leave) => leave._id === action.payload._id
        );
        if (index !== -1) {
          state.leaves[index] = action.payload;
        }
      })
      .addCase(updateLeaveStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --------------------------
      // Fetch approved leaves
      // --------------------------
      .addCase(fetchApprovedLeaves.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApprovedLeaves.fulfilled, (state, action) => {
        state.loading = false;
        state.approvedLeaves = action.payload;
      })
      .addCase(fetchApprovedLeaves.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default leaveSlice.reducer;

