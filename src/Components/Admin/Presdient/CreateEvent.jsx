import { message } from "antd";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getUserSocieties } from "../../../Actions/societyactions";
import { createEvent } from "../../../Actions/EventAction";
import UserOptions from "./SpeedDial";
import { getSelectedSociety } from "../../../Utils/societyStorage";

const CreateEvent = () => {
  const dispatch = useDispatch();

  const { error, loading, newEvent } = useSelector((state) => state.SocietyEvents);
  const { societies } = useSelector((state) => state.GetSocieties);
  const {user}=useSelector((state)=>state.User)
  const societyId=getSelectedSociety()

  useEffect(() => {
    if (error) {
      // If error is an object, try to extract a readable message
      let errorMsg = typeof error === 'string'
        ? error
        : error.message || error._message || JSON.stringify(error);

      message["error"](errorMsg);
      dispatch(clearError());
    }
    if (user) {
      dispatch(getUserSocieties(user._id));
    }
  }, [dispatch, user, error]);

  
  const [formData, setFormData] = useState({
    name: "",
    eventType: "social", // set default to avoid empty value
    date: "",
    time: "",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
      if (societyId) {
        const payload = { ...formData, eventType: formData.eventType };
        dispatch(createEvent(societyId, payload));
        message.success("Event created successfully!");
        setFormData({
          name: "",
          eventType: "social",
          date: "",
          time: "",
          location: "",
          description: "",
        });
      } else {
        message.warning("Society ID is not available.");
    }
  };


  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">
          Schedule an Event
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Event Title
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-200 focus:outline-none"
              placeholder="Enter event title"
              required
            />
          </div>
          <div className="mb-4">
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Event Type
  </label>
  <select
    name="eventType"
    value={formData.eventType}
    onChange={handleChange}
    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-200 focus:outline-none"
    required
  >
    <option value="social">Social</option>
    <option value="workshop">Workshop</option>
    <option value="seminar">Seminar</option>
    {/* Add other event types as needed */}
  </select>
</div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-200 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-200 focus:outline-none"
                required
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-200 focus:outline-none"
              placeholder="Enter event location"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-200 focus:outline-none"
              placeholder="Enter event description"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:ring focus:ring-indigo-200"
            onClick={handleSubmit}
          >
            Submit Event
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
