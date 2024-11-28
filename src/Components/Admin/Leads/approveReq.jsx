import React, { useEffect, useState } from "react";
import tempimg from "../../../Assets/Images/acm.jpg";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import { GetSingleSocietyResponses, UpdateUserResponseStatus } from "../../../Actions/FormResponse";
import { clearError } from "../../../Actions/formActions";
import { AddMemberTosociety, getUserSocieties } from "../../../Actions/societyactions";
import { AddMembertoTeam } from "../../../Actions/TeamActions";
import UserOptions from "./SpeedDial";

const LeadInductionResponses = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.User);
  const { societies } = useSelector((state) => state.GetSocieties);
  const { error, forms } = useSelector((state) => state.GetSingleSocietyUserResponses);

  const [filteredForms, setFilteredForms] = useState([]);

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
      dispatch(GetSingleSocietyResponses(formId));
    }
  }, [societies, dispatch]);

  useEffect(() => {
    if (forms) {
      // Filter responses with pending status
      console.log("The status of the forms is: ",forms.status)
      const pendingForms = forms.filter((form) => form.status === "pending");
      setFilteredForms(pendingForms);
    }
  }, [forms]);

  const handleAcceptClick = (memberId) => {
    const role = "member";
    if (societies && societies.length > 0) {
      const teamId = societies[0]?.teamId?._id;
      const societyId=societies[0]?.societyId?._id
  
    dispatch(AddMemberTosociety(societyId, memberId,teamId,role));
    dispatch(AddMembertoTeam(teamId,memberId,role))
      const formId = societies[0]?.societyId?.formId;
      dispatch(UpdateUserResponseStatus(memberId, formId, "approved"));
    }
    if (!error) {
      message.success("User Added to Society Successfully");
      setFilteredForms((prev) => prev.filter((form) => form.userId !== memberId));
    }
  };

  const handleRejectClick = (formId, memberId) => {
    // Update status to rejected
    dispatch(UpdateUserResponseStatus(memberId, formId, "rejected"));
    if (!error) {
      message.success("Response Rejected Successfully");
      setFilteredForms((prev) => prev.filter((form) => form.userId !== memberId));
    }
  };

  return (
    
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <UserOptions/>
      {/* Header */}
    {societies && societies.map((society)=>
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg rounded-lg p-8 text-center mb-8">
        <img
          src={society?.societyId?.picture}
          alt="Form"
          className="mx-auto w-28 h-28 rounded-full border-4 border-white mb-6"
        />
        <h1 className="text-4xl font-bold">Lead Induction Responses</h1>
        <p className="text-lg mt-2">Responses submitted by applicants.</p>
      </div>
    )}

      {/* Responses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredForms && filteredForms.length > 0 ? (
          filteredForms.map((form) => (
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
                  onClick={() => handleAcceptClick(form.userId)}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleRejectClick(form._id, form.userId)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 bg-gray-200 border border-gray-300 rounded-lg p-4 text-center shadow-sm flex items-center justify-center space-x-2">
          <span className="material-icons text-gray-400">event_busy</span>
          <span>No upcoming events available.</span>
        </p>
        )}
      </div>
    </div>
    
  );
};

export default LeadInductionResponses;
