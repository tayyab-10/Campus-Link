import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Loader from "../Loader/Loader";
import { getSelectedSociety } from "../../Utils/societyStorage";

const ProtectedRoute = ({ isAdmin }) => {
  const { loading, isAuthenticated, user } = useSelector((state) => state.User);
  const { societies } = useSelector((state) => state.GetSocieties || {});
  const SocietyId = getSelectedSociety();
  const userSociety = societies?.find((soc) => soc.societyId?._id === SocietyId);
  const userSocietyRole = userSociety?.role?.toLowerCase();

  if (loading) return <Loader />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Use society role for protected route check (case-insensitive)
  const allowedRoles = ["admin", "president", "lead", "vice-president", "member"];
  if (isAdmin && !allowedRoles.includes((userSocietyRole || "").toLowerCase())) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
