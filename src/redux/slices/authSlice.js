// import { createSlice } from "@reduxjs/toolkit";
// import {
//   saveToken,
//   getCurrentUser,
//   removeToken,
// } from "../../utils/authStorage";

// const initialState = {
//   token: "dummy",
//   userId: "1",
//   role: "USER",
//   data: {},
//   isLoggedIn: true,
//   isAuthChecked: true,
// };



// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     loginUser(state, action) {
//       const { token, userId, role, data } = action.payload;
//       console.log(token, userId, role, data);
//       state.token = token;
//       state.role = role;
//       state.userId = userId;
//       state.data = data;
//       state.isLoggedIn = true;
//       saveToken(userId, token, role,data);
//     },

//     logoutUser(state) {
//       if (state.userId) {
//         removeToken(state.userId);
//       }
//       state.token = null;
//       state.userId = null;
//       state.role = null;
//       state.data = null;
//       state.isLoggedIn = false;
//       state.isAuthChecked = true;
//     },

// //    loadUserFromStorage(state) {
// //   const user = getCurrentUser();

// //   if (user && user.token) {
// //     state.token = user.token;
// //     state.userId = user.userId;
// //     state.role = user.role || "USER";
// //     state.data = user.data || null;
// //     state.isLoggedIn = true;   // ✅ force login
// //   } else {
// //     state.isLoggedIn = true;   // ✅ still allow user panel
// //     state.role = "USER";
// //   }

// //   state.isAuthChecked = true; // ✅ VERY IMPORTANT
// // }
// loadUserFromStorage(state) {
//   state.isLoggedIn = true;
//   state.role = "USER";
//   state.isAuthChecked = true;
// }



//   },
// });

// export const { loginUser, logoutUser, loadUserFromStorage } = authSlice.actions;
// export default authSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: true,   // FORCE LOGIN
  role: "USER",
  isAuthChecked: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginUser: () => {},   // 👈 dummy
    logoutUser: () => {},  // 👈 dummy
  },
});

export const { loginUser, logoutUser } = authSlice.actions;
export default authSlice.reducer;
