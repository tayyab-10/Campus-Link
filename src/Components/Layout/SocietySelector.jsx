import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserSocieties } from "../../Actions/societyactions";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader/Loader";
import { setSelectedSociety } from "../../Utils/societyStorage";
import { FiUsers, FiChevronRight, FiUser } from "react-icons/fi";
import { LoadUser } from "../../Actions/userActions";

const SocietySelector = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.User);
  const { societies, loading } = useSelector((state) => state.GetSocieties);

  useEffect(() => {
    if (user?._id) {
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user]);

  const handleSocietySelect = (societyId) => {
    setSelectedSociety(societyId);
    const selectedSocietyObj = societies.find(
      (s) => s.societyId?._id === societyId
    );
    const role = selectedSocietyObj?.role;
    localStorage.setItem("UserRole", role);
    let path = "/";
    if (role === "admin") path = `/${user.name}/admin/AdminProfile`;
    else if (role === "lead") path = `/${user.name}/lead/MyProfile`;
    else if (role === "creator") path = `/${user.name}/creator/CreatorProfile`;
    else path = `/${user.name}/user/Profile`;

    navigate(path, { state: { societyId } });
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <FiUsers className="text-blue-600 text-2xl" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            Select a Society
          </h1>
          <p className="text-gray-600">
            Choose which society you want to access
          </p>
        </div>

        {/* Society List */}
        {societies && societies.length > 0 ? (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Desktop Table Header (hidden on mobile) */}
            <div className="hidden md:grid grid-cols-12 gap-4 border-b px-6 py-3 bg-gray-50 text-sm text-gray-600 font-medium">
              <div className="col-span-5">Society</div>
              <div className="col-span-2">Your Role</div>
              <div className="col-span-3">President</div>
              <div className="col-span-2"></div>
            </div>

            {societies.map((society, index) => (
              <div
                key={society.societyId?._id || index}
                onClick={() => handleSocietySelect(society.societyId._id)}
                className={`flex flex-col md:grid md:grid-cols-12 gap-4 p-4 md:p-6 text-sm text-gray-700 cursor-pointer hover:bg-blue-50 transition ${
                  index !== societies.length - 1 ? "border-b" : ""
                }`}
              >
                {/* Society Info */}
                <div className="md:col-span-5 flex items-center space-x-3">
                  <img
                    src={
                      society.societyId?.picture?.url ||
                      "https://via.placeholder.com/40"
                    }
                    alt="logo"
                    className="w-10 h-10 rounded-full object-cover border border-gray-200"
                  />
                  <div>
                    <h3 className="font-medium text-gray-800">
                      {society.societyId?.Societyname || "Unnamed Society"}
                    </h3>
                    <p className="text-gray-500 text-xs md:hidden line-clamp-1">
                      {society.societyId?.description || "No description"}
                    </p>
                  </div>
                </div>

                {/* Role */}
                <div className="md:col-span-2 flex items-center">
                  <span className="capitalize px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs md:text-sm">
                    {society.role}
                  </span>
                </div>

                {/* President */}
                <div className="md:col-span-3 flex items-center text-gray-600">
                  <FiUser className="mr-2 text-gray-400 hidden md:block" />
                  <span>{society.societyId?.PresidentName || "N/A"}</span>
                </div>

                {/* Action */}
                <div className="md:col-span-2 flex items-center justify-end">
                  <FiChevronRight className="text-gray-400" />
                </div>

                {/* Mobile Description */}
                <div className="md:hidden text-gray-500 text-sm mt-2">
                  <p className="line-clamp-2">
                    {society.societyId?.description ||
                      "No description available"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FiUsers className="text-gray-400 text-2xl" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              No Societies Found
            </h3>
            <p className="text-gray-600 mb-4">
              You haven't joined any societies yet.
            </p>
            <button
              onClick={() => navigate("/societies")}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse Societies
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocietySelector;
