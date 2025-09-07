import { configureStore } from "@reduxjs/toolkit";

import authSlice from "./auth-slice";
import leaveSlice from "./leave";
import adminLeaveReducer from "./admin"


const store = configureStore({
    reducer:{
        auth:authSlice,
        leave:leaveSlice,
        adminLeaves: adminLeaveReducer,
    }
});
export default store;