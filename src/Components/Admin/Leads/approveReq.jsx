import React, { useEffect, useState } from "react";
import tempimg from "../../../Assets/Images/acm.jpg";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import { GetSingleSocietyResponses, UpdateUserResponseStatus } from "../../../Actions/FormResponse";
import { clearError } from "../../../Actions/formActions";
import { AddMemberTosociety, getUserSocieties } from "../../../Actions/societyactions";

const LeadInductionResponses = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.User);
  const { societies } = useSelector((state) => state.GetSocieties);
  const {error,forms}=useSelector((state)=>state.GetSingleSocietyUserResponses)
  
  useEffect(() => {
    if (error) {
      message.error("Some Error has Occurred");
      dispatch(clearError());
    }
    if (user && user._id) {
      dispatch(getUserSocieties(user._id));
    }
  }, [error, dispatch, user]);

  useEffect(() => {
    if (societies && societies.length > 0) {
      const formId = societies[0]?.societyId?.formId; 
      if (formId) {
       
        dispatch(GetSingleSocietyResponses(formId));
      }
    }
  }, [societies, dispatch]);

   console.log("The FOrms are",forms)

  // State for handling feedback
  const [selectedResponse, setSelectedResponse] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Handle feedback modal open
  const handleFeedbackModal = (response) => {
    setSelectedResponse(response);
    setShowModal(true);
  };

  // Handle sending feedback
  const handleSendFeedback = () => {
    console.log("Feedback sent for:", selectedResponse);
    console.log("Feedback:", feedback);
    setFeedback("");
    setShowModal(false);
  };

  const handleAcceptClick=(societyId,memberId)=>{
   const role="member"
   dispatch(AddMemberTosociety(societyId,memberId,role))
   if (societies && societies.length > 0) {
    const formId = societies[0]?.societyId?.formId; 
    const societyId = societies[0]?.societyId?._id; 
   dispatch(UpdateUserResponseStatus(memberId,formId,"Accepted"))
   }
   if(!error){
    message.success("User Added to Society Successfully")
   }
   console.log("Member Saved successfully")
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg rounded-lg p-8 text-center mb-8">
        <img
          src={tempimg}
          alt="Form"
          className="mx-auto w-28 h-28 rounded-full border-4 border-white mb-6"
        />
        <h1 className="text-4xl font-bold">Lead Induction Responses</h1>
        <p className="text-lg mt-2">Responses submitted by applicants.</p>
      </div>

      {/* Responses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {forms && forms.length > 0 ? (
          forms.map((form) => (
            <div
              key={form._id}
              className="bg-white shadow-lg rounded-lg p-6 hover:shadow-2xl transform hover:-translate-y-2 transition-all"
            >
              <h3 className="text-xl font-semibold text-gray-800">
                {form.responses.find((resp) => resp.fieldName === "Name")?.value}
              </h3>
              <p className="text-sm text-gray-500">
                {form.responses.find((resp) => resp.fieldName === "Email")?.value}
              </p>
              <div className="mt-4 space-y-3">
                {form.responses.map((response, idx) => (
                  <p key={idx} className="text-gray-700">
                    <span className="font-semibold text-gray-900">
                      {response.fieldName}:
                    </span>{" "}
                    {response.value}
                  </p>
                ))}
              </div>

              {/* Actions */}
              <div className="flex justify-between mt-6">
                <button
                  onClick={() => handleAcceptClick(form.societyId, form.userId)}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                 
                >
                  Accept
                </button>
                <button
                  onClick={() => alert(`Rejected: ${form.responses[0].value}`)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Reject
                </button>
                <button
                  onClick={() => handleFeedbackModal(form)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Feedback
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No responses available.</p>
        )}
      </div>

      {/* Feedback Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-md shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Send Feedback</h3>
            <p className="text-gray-600 mb-4">
              Feedback for:{" "}
              <span className="font-semibold">
                {selectedResponse?.responses.find((resp) => resp.fieldName === "Name")?.value}
              </span>
            </p>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write your feedback here..."
              rows="4"
            ></textarea>
            <div className="mt-6 flex justify-end space-x-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSendFeedback}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadInductionResponses;
