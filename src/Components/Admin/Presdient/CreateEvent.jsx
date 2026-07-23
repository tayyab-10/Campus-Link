import { message } from "antd";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getUserSocieties } from "../../../Actions/societyactions";
import { createEvent } from "../../../Actions/EventAction";
import { getSelectedSociety } from "../../../Utils/societyStorage";
import { CalendarOutlined, EnvironmentOutlined, InfoCircleOutlined, DollarOutlined, BankOutlined, UserOutlined, TeamOutlined } from "@ant-design/icons";
import { CreditCardOutlined } from "@material-ui/icons";

const CreateEvent = () => {
  const dispatch = useDispatch();

  const { error, loading, newEvent } = useSelector((state) => state.SocietyEvents);
  const { societies, error: societiesError } = useSelector((state) => state.GetSocieties);
  const { user, error: userError } = useSelector((state) => state.User);
  // Error handling for all error slices
  useEffect(() => {
    if (societiesError) {
      const errorMessage = typeof societiesError === "string" ? societiesError : societiesError.message || "Something went wrong (societies)";
      message.error(errorMessage);
    }
  }, [societiesError]);

  useEffect(() => {
    if (userError) {
      const errorMessage = typeof userError === "string" ? userError : userError.message || "Something went wrong (user)";
      message.error(errorMessage);
    }
  }, [userError]);
  const societyId = getSelectedSociety();

  useEffect(() => {
    if (error) {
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
    eventType: "social",
    date: "",
    time: "",
    location: "",
    description: "",
    totalSeats: "",
    availableSeats: "",
    paid: false,
    amount: "",
    bankDetails: {
      bankName: "",
      accountNumber: "",
      accountHolderName: "",
    },
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "paid") {
      setFormData((prev) => ({ ...prev, paid: checked }));
    } else if (name === "amount") {
      setFormData((prev) => ({ ...prev, amount: value }));
    } else if (["bankName", "accountNumber", "accountHolderName"].includes(name)) {
      setFormData((prev) => ({
        ...prev,
        bankDetails: {
          ...prev.bankDetails,
          [name]: value,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (societyId) {
      // Convert seat numbers to integers
      const totalSeats = parseInt(formData.totalSeats) || 0;
      const availableSeats = parseInt(formData.availableSeats) || totalSeats;
      
      const payload = {
        ...formData,
        totalSeats: totalSeats,
        availableSeats: availableSeats,
        eventType: formData.eventType,
        paid: formData.paid,
        paymentDetails: formData.paid
          ? {
              amount: formData.amount,
              bankDetails: {
                bankName: formData.bankDetails.bankName,
                accountNumber: formData.bankDetails.accountNumber,
                accountHolderName: formData.bankDetails.accountHolderName,
              },
            }
          : {},
      };
      
      dispatch(createEvent(societyId, payload));
      message.success("Event created successfully!");
      setFormData({
        name: "",
        eventType: "social",
        date: "",
        time: "",
        location: "",
        description: "",
        totalSeats: "",
        availableSeats: "",
        paid: false,
        amount: "",
        bankDetails: {
          bankName: "",
          accountNumber: "",
          accountHolderName: "",
        },
      });
    } else {
      message.warning("Society ID is not available.");
    }
  };

  // Update available seats when total seats changes
  useEffect(() => {
    if (formData.totalSeats && !formData.availableSeats) {
      setFormData(prev => ({
        ...prev,
        availableSeats: prev.totalSeats
      }));
    }
  }, [formData.totalSeats]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border border-blue-100 p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-800 mb-2">Create New Event</h1>
          <p className="text-gray-600">Schedule an event for your society members</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Event Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Event Title *
            </label>
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Enter event title"
                required
              />
              <InfoCircleOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            </div>
          </div>

          {/* Event Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Event Type *
            </label>
            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            >
              <option value="social">Social Gathering</option>
              <option value="workshop">Workshop</option>
              <option value="seminar">Seminar</option>
              <option value="conference">Conference</option>
              <option value="webinar">Webinar</option>
              <option value="networking">Networking</option>
              <option value="hackathon">Hackathon</option>
              <option value="fundraiser">Fundraiser</option>
              <option value="competition">Competition</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date *
              </label>
              <div className="relative">
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                <CalendarOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time *
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location *
            </label>
            <div className="relative">
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Enter event location"
                required
              />
              <EnvironmentOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            </div>
          </div>

          {/* Seating Capacity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Seats *
              </label>
              <div className="relative">
                <input
                  type="number"
                  name="totalSeats"
                  value={formData.totalSeats}
                  onChange={handleChange}
                  className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Total capacity"
                  min="1"
                  required
                />
                <TeamOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Available Seats *
              </label>
              <div className="relative">
                <input
                  type="number"
                  name="availableSeats"
                  value={formData.availableSeats}
                  onChange={handleChange}
                  className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Available seats"
                  min="0"
                  max={formData.totalSeats || undefined}
                  required
                />
                <TeamOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
              placeholder="Describe your event in detail..."
              required
            ></textarea>
          </div>

          {/* Paid Event Toggle */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-center mb-4">
              <input
                type="checkbox"
                name="paid"
                checked={formData.paid}
                onChange={handleChange}
                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                id="paid-event"
              />
              <label htmlFor="paid-event" className="ml-3 text-lg font-medium text-gray-900">
                This is a paid event
              </label>
            </div>

            {formData.paid && (
              <div className="space-y-4 pl-8 border-l-2 border-blue-300 ml-2">
                {/* Ticket Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ticket Price (Rs.) *
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      required
                    />
                    <DollarOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                  </div>
                </div>

                {/* Bank Details */}
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                    <BankOutlined className="mr-2 text-blue-600" />
                    Bank Transfer Details
                  </h4>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bank Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="bankName"
                          value={formData.bankDetails.bankName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          placeholder="Enter bank name"
                          required
                        />
                        <BankOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Account Number *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="accountNumber"
                          value={formData.bankDetails.accountNumber}
                          onChange={handleChange}
                          className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          placeholder="Enter account number"
                          required
                        />
                        <CreditCardOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Account Holder Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="accountHolderName"
                          value={formData.bankDetails.accountHolderName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          placeholder="Enter account holder name"
                          required
                        />
                        <UserOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 focus:outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Creating Event...
              </div>
            ) : (
              "Create Event"
            )}
          </button>
        </form>

        {/* Footer Note */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 text-center">
            <InfoCircleOutlined className="mr-2 text-blue-500" />
            All fields marked with * are required. Paid event details will be visible to attendees during registration.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;