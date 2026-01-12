import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import RegisterPage from "../../screens/landing/RegisterPage";
import LoginPage from "../../screens/landing/LoginPage";
import AdminLogin from "../../screens/landing/AdminLogin";
import LoginLayout from "../../layout/LoginLayout";

const Auth = () => {
  return (
    <Routes>
      {/* USER AUTH */}
      <Route
        path=""
        element={<LoginLayout inner={<LoginPage />} />}
      />

      <Route
        path="register"
        element={<LoginLayout inner={<RegisterPage />} />}
      />

      {/* ADMIN AUTH */}
      <Route
        path="admin"
        element={<AdminLogin />}
      />

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="" />} />
    </Routes>
  );
};

export default Auth;
