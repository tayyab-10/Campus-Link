import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserSocieties } from "../../Actions/societyactions";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader/Loader";
import { setSelectedSociety } from "../../Utils/societyStorage";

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
    setSelectedSociety(societyId)
    let path = "/";
    if (user.role === "admin") path = `/${user.name}/admin/AdminProfile`;
    else if (user.role === "lead") path = `/${user.name}/lead/MyProfile`;
    else if (user.role === "creator") path = `/${user.name}/creator/CreatorProfile`;
    else path = `/${user.name}/user/Profile`;

    navigate(path, { state: { societyId } });
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
        Select a Society
      </h1>

      {societies && societies.length > 0 ? (
        <div className="w-full max-w-4xl mx-auto bg-white border rounded-lg shadow-sm">
          <div className="grid grid-cols-4 gap-4 border-b px-6 py-3 bg-gray-100 text-sm text-gray-600 font-semibold">
            <div>Society</div>
            <div>Your Role</div>
            <div>President</div>
            <div>Description</div>
          </div>

          {societies.map((s, idx) => (
            <div
              key={s.societyId._id}
              onClick={() => handleSocietySelect(s.societyId._id)}
              className={`grid grid-cols-4 gap-4 px-6 py-4 text-sm text-gray-700 cursor-pointer hover:bg-blue-50 transition ${
                idx !== societies.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="flex items-center space-x-3">
                <img
                  src={s.societyId.picture?.url}
                  alt="logo"
                  className="w-10 h-10 rounded-full object-cover border border-gray-300"
                />
                <span className="font-medium">{s.societyId.Societyname}</span>
              </div>
              <div className="capitalize">{s.role}</div>
              <div>{s.societyId.PresidentName}</div>
              <div className="truncate text-gray-500">
                {s.societyId.description}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-lg mt-12">
          No societies found for your account.
        </p>
      )}
    </div>
  );
};

export default SocietySelector;
