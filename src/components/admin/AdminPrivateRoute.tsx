// AdminPrivateRoute.tsx
import React, { type JSX } from "react";
import { Navigate } from "react-router-dom";

interface Props {
  element: JSX.Element;
}

const AdminPrivateRoute: React.FC<Props> = ({ element }) => {
  // Ví dụ: lấy token và role từ localStorage
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Nếu không có token hoặc role không phải admin → redirect signin
  if (!token || role !== "Admin") {
    return <Navigate to="/signin" replace />;
  }

  return element;
};

export default AdminPrivateRoute;
