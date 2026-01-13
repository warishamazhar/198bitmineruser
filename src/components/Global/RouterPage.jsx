// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import Authenticated from "../Screen/Authenticated";
// import { loadUserFromStorage } from "../../redux/slices/authSlice";

// const RouterPage = () => {
//   const dispatch = useDispatch();
//   const { isAuthChecked } = useSelector((state) => state.isLoggedUser);

//   useEffect(() => {
//     dispatch(loadUserFromStorage());
//   }, [dispatch]);

//   // ⛔ STOP rendering until auth is ready
//   if (!isAuthChecked) return null;

//   return (
//     <Router>
//       <Routes>
//         {/* ROOT */}
//         <Route path="/" element={<Navigate to="/user" replace />} />

//         {/* USER PANEL */}
//         <Route path="/user/*" element={<Authenticated />} />

//         {/* ADMIN PANEL (optional) */}
//         <Route path="/admin/*" element={<Authenticated />} />

//         {/* FALLBACK */}
//         <Route path="*" element={<Navigate to="/user" replace />} />
//       </Routes>
//     </Router>
//   );
// };

// export default RouterPage;
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Authenticated from "../Screen/Authenticated";

const RouterPage = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ROOT */}
        <Route path="/" element={<Navigate to="/user" replace />} />

        {/* USER PANEL */}
        <Route path="/user/*" element={<Authenticated />} />

        {/* FALLBACK */}
        {/* <Route path="*" element={<Navigate to="/user" replace />} /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default RouterPage;
