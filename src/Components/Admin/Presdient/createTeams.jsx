import React, {useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import { createTeam } from "../../../Actions/TeamActions";
import { clearError } from "../../../Actions/formActions";
import { getUserSocieties } from "../../../Actions/societyactions";
// import { createTeam } from "../../../Actions/teamActions";

const CATEGORY_OPTIONS = [
  "technical", "cultural", "sports", "academic", "social", "other"
];

const CreateTeam = ({ societyId }) => {
  const dispatch = useDispatch();
  const { societies, error } = useSelector((state) => state.GetSocieties);
  const { user, error: userError } = useSelector((state) => state.User);
  // Error handling for all error slices
  useEffect(() => {
    if (userError) {
      const errorMessage = typeof userError === "string" ? userError : userError.message || "Something went wrong (user)";
      message.error(errorMessage);
    }
  }, [userError]);

  useEffect(() => {
    if (error) {
      message["error"](error);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user, error]);

  const [formData, setFormData] = useState({
    name: "",
    picture: null,
    description: "",
    category: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      message.error("Team Picture must be less than 5MB");
      return;
    }
    setFormData({ ...formData, picture: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.description || !formData.picture || !formData.category) {
      return message.error("All fields are required");
    }

    const teamData = new FormData();
    teamData.append("name", formData.name);
    teamData.append("picture", formData.picture);
    teamData.append("description", formData.description);
    teamData.append("category", formData.category);
    teamData.append("societyId", societyId);

    if (societies && societies.length > 0) {
      const societyId = societies[0]?.societyId?._id;
      if (societyId) {
        dispatch(createTeam(societyId, teamData));
        message.success("Team created successfully!");
      } else {
        message.warning("Society ID is not available.");
      }
    }
    setFormData({ name: "", picture: null, description: "", category: "" });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-lg p-8 max-w-3xl w-full">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Create a New Team
        </h2>
        <p className="text-gray-600 text-center mt-2">
          Add a team to manage and organize society activities.
        </p>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {/* Team Name */}
          <div className="relative">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Team Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="mt-1 p-3 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter team name"
              maxLength="20"
            />
          </div>

          {/* Team Picture */}
          <div className="relative">
            <label
              htmlFor="picture"
              className="block text-sm font-medium text-gray-700"
            >
              Upload Team Picture
            </label>
            <input
              type="file"
              id="picture"
              name="picture"
              accept="image/*"
              onChange={handleFileChange}
              className="mt-1 p-3 w-full border rounded-lg cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          {/* Team Description */}
          <div className="relative">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              className="mt-1 p-3 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Describe the purpose of this team"
            ></textarea>
          </div>

          {/* Category Dropdown */}
          <div className="relative">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="mt-1 p-3 w-full border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            >
              <option value="">Select category</option>
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all"
            >
              Create Team
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTeam;
