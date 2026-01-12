import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Authenticated from "../Screen/Authenticated";
import Auth from "../Screen/Auth";
import { loadUserFromStorage } from "../../redux/slices/authSlice";

const RouterPage = () => {
  const dispatch = useDispatch();

  const isLoggedIn = useSelector(
    (state) => state?.isLoggedUser?.isLoggedIn
  );

  useEffect(() => {
    dispatch(loadUserFromStorage());
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        {/* LOGIN */}
        <Route
          path="/login"
          element={isLoggedIn ? <Navigate to="/user" /> : <Auth />}
        />

        {/* USER PANEL */}
        <Route
          path="/user/*"
          element={isLoggedIn ? <Authenticated /> : <Navigate to="/login" />}
        />

        {/* ADMIN PANEL */}
        <Route
          path="/admin/*"
          element={isLoggedIn ? <Authenticated /> : <Navigate to="/login" />}
        />

        {/* DEFAULT */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default RouterPage;
