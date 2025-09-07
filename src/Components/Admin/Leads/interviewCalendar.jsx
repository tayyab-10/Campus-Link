import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DeleteMemberFromSociety, getSocietyMembers } from "../../../Actions/societyactions";
import { getSelectedSociety } from "../../../Utils/societyStorage";
import { CalendarDays } from "lucide-react";
import { GetAllForms, UpdateUserResponseStatus } from "../../../Actions/FormResponse";
import { fetchFormBySocietyId } from "../../../Actions/formActions";
import { message, Modal } from "antd";
import { updateMemberRole } from "../../../Actions/MemberAction";
import { AddMembertoTeam } from "../../../Actions/TeamActions";

const InterviewCalendar = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userResponseFormId, setUserResponseFormId] = useState(null);

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.User);
  const { members, loading: membersLoading } = useSelector((state) => state.GetSocietyMembers);
  const { form } = useSelector((state) => state.GetForm);
  const { forms } = useSelector((state) => state.GetUserReponses);

  const SocietyId = getSelectedSociety();
  const userId = user._id;

  useEffect(() => {
    if (SocietyId) {
      dispatch(getSocietyMembers(SocietyId));
      dispatch(fetchFormBySocietyId(SocietyId));
      dispatch(GetAllForms());
    }
  }, [SocietyId, dispatch]);

  useEffect(() => {
    if (form?._id && forms?.length > 0) {
      const matchedResponse = forms.find((useform) => useform.formId === form._id);
      if (matchedResponse?.formId) {
        setUserResponseFormId(matchedResponse.formId);
      }
    }
  }, [form, forms]);

  useEffect(() => {
    if (members && userId) {
      const lead = members.find((member) => member.userId._id === userId);
      const leadMemberId = lead?.userId?._id;

      if (leadMemberId) {
        const filteredCandidates = members.filter(
          (member) =>
            member.status === "interview" &&
            member.interview.accepted === true &&
            member.interview?.invitedBy === leadMemberId
        );
        setCandidates(filteredCandidates);
      }
      console.log("The filtered candidates are: ", candidates);
      setLoading(false);
    }
  }, [members, userId]);

  const handleAction = async (memberId, actionType, candidateUserId) => {
    if (actionType === "rejected") {
      Modal.confirm({
        title: "Confirm Rejection",
        content: "Are you sure you want to reject this candidate? This will remove them from the society.",
        okText: "Yes, Reject",
        cancelText: "Cancel",
        okButtonProps: { danger: true },
        onOk: async () => {
          try {
            await dispatch(DeleteMemberFromSociety(SocietyId, candidateUserId));

            if (userResponseFormId) {
              await dispatch(UpdateUserResponseStatus(candidateUserId, userResponseFormId, "rejected"));
            }

            message.success("Candidate rejected and removed from the society.");
            dispatch(getSocietyMembers(SocietyId)); // Refresh members
          } catch (error) {
            message.error("Failed to reject candidate.");
          }
        }
      });
    } 
    else if (actionType === "approved" || actionType === "selected") {
      try {
        if (userResponseFormId) {
          await dispatch(UpdateUserResponseStatus(candidateUserId, userResponseFormId, "approved"));
          await dispatch(updateMemberRole(memberId, "member", "approved"));

          const lead = members.find((member) => member.userId._id === userId);
          const leadTeamId = lead?.teamId?._id;

          if (leadTeamId) {
            await dispatch(AddMembertoTeam(leadTeamId, candidateUserId, "member"));
          }
        }

        message.success("Candidate has been successfully added to the society.");
        dispatch(getSocietyMembers(SocietyId)); // Refresh
      } catch (error) {
        message.error("Failed to approve candidate.");
      }
    }
  };

  if (loading || membersLoading) {
    return (
      <div className="p-4 md:p-8 text-center text-gray-500">
        Loading interview candidates...
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="p-4 md:p-8 text-center text-gray-400">
        No candidates available for interview in your team.
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-gray-800">Interview Calendar</h2>
      
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto rounded-xl shadow border">
        <table className="min-w-full divide-y divide-gray-200 bg-white">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="p-4 text-sm font-semibold text-gray-600">Candidate</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Email</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Invited On</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Interview Status</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {candidates.map((candidate) => (
              <tr key={candidate._id} className="hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3">
                  <img
                    src={candidate.userId?.avatar?.url}
                    alt={candidate.userId?.name}
                    className="w-10 h-10 rounded-full object-cover border"
                  />
                  <span className="font-medium text-gray-800">{candidate.userId?.name}</span>
                </td>
                <td className="p-4 text-sm text-gray-600">{candidate.userId?.email}</td>
                <td className="p-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="w-4 h-4 text-gray-500" />
                    {new Date(candidate.createdAt).toLocaleDateString()}
                  </div>
                </td>
                <td className="p-4 text-sm">
                  {candidate.interview?.scheduled ? (
                    <span className="text-green-600 font-semibold">Scheduled</span>
                  ) : (
                    <span className="text-yellow-600 font-semibold">Not Scheduled</span>
                  )}
                </td>
                <td className="p-4 space-x-2">
                  <button
                    onClick={() => handleAction(candidate._id,"approved", candidate.userId._id)}
                    className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleAction(candidate._id,"rejected", candidate.userId._id)}
                    className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded hover:bg-red-200"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {candidates.map((candidate) => (
          <div key={candidate._id} className="bg-white rounded-lg shadow border p-4">
            <div className="flex items-center gap-3 mb-3">
              <img
                src={candidate.userId?.avatar?.url}
                alt={candidate.userId?.name}
                className="w-12 h-12 rounded-full object-cover border"
              />
              <div>
                <h3 className="font-medium text-gray-800">{candidate.userId?.name}</h3>
                <p className="text-sm text-gray-600">{candidate.userId?.email}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <CalendarDays className="w-4 h-4 text-gray-500" />
                <span>{new Date(candidate.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="text-sm">
                {candidate.interview?.scheduled ? (
                  <span className="text-green-600 font-semibold">Scheduled</span>
                ) : (
                  <span className="text-yellow-600 font-semibold">Not Scheduled</span>
                )}
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => handleAction(candidate._id,"approved", candidate.userId._id)}
                className="flex-1 px-3 py-2 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200"
              >
                Approve
              </button>
              <button
                onClick={() => handleAction(candidate._id,"rejected", candidate.userId._id)}
                className="flex-1 px-3 py-2 bg-red-100 text-red-700 text-sm rounded hover:bg-red-200"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewCalendar;