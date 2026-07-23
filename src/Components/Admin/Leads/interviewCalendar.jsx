import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DeleteMemberFromSociety, getSocietyMembers } from "../../../Actions/societyactions";
import { getSelectedSociety } from "../../../Utils/societyStorage";
import { CalendarDays, MapPin, Video, Clock, Monitor } from "lucide-react";
import { GetAllForms, UpdateUserResponseStatus } from "../../../Actions/FormResponse";
import { fetchFormBySocietyId } from "../../../Actions/formActions";
import { message, Modal } from "antd";
import { candidateAccept, InterviewRejection, updateMemberRole } from "../../../Actions/MemberAction";
import { AddMembertoTeam } from "../../../Actions/TeamActions";

const InterviewCalendar = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userResponseFormId, setUserResponseFormId] = useState(null);
  const [expandedCandidate, setExpandedCandidate] = useState(null);

  const dispatch = useDispatch();
  const { user, error: userError } = useSelector((state) => state.User);
  const { members, loading: membersLoading, error: societyMembersError } = useSelector((state) => state.GetSocietyMembers);
  const { form, error: formError } = useSelector((state) => state.GetForm);
  const { forms, error: userResponsesError } = useSelector((state) => state.GetUserReponses);
  // Error handling for all error slices
  useEffect(() => {
    if (userError) {
      const errorMessage = typeof userError === "string" ? userError : userError.message || "Something went wrong (user)";
      message.error(errorMessage);
    }
  }, [userError]);

  useEffect(() => {
    if (societyMembersError) {
      const errorMessage = typeof societyMembersError === "string" ? societyMembersError : societyMembersError.message || "Something went wrong (society members)";
      message.error(errorMessage);
    }
  }, [societyMembersError]);

  useEffect(() => {
    if (formError) {
      const errorMessage = typeof formError === "string" ? formError : formError.message || "Something went wrong (form)";
      message.error(errorMessage);
    }
  }, [formError]);

  useEffect(() => {
    if (userResponsesError) {
      const errorMessage = typeof userResponsesError === "string" ? userResponsesError : userResponsesError.message || "Something went wrong (user responses)";
      message.error(errorMessage);
    }
  }, [userResponsesError]);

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
            dispatch(InterviewRejection(SocietyId, candidateUserId));
            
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
          
          const lead = members.find((member) => member.userId._id === userId);
          const leadTeamId = lead?.teamId?._id;
          
          if (leadTeamId) {
            await dispatch(updateMemberRole(memberId, "member", leadTeamId, "active"));
            await dispatch(AddMembertoTeam(leadTeamId, candidateUserId, "member"));
          }
          await dispatch(candidateAccept(SocietyId, candidateUserId));
        }

        message.success("Candidate has been successfully added to the society.");
        dispatch(getSocietyMembers(SocietyId)); // Refresh
      } catch (error) {
        message.error("Failed to approve candidate.");
      }
    }
  };

  const toggleCandidateDetails = (candidateId) => {
    setExpandedCandidate(expandedCandidate === candidateId ? null : candidateId);
  };

  const formatInterviewTime = (dateString, timeString) => {
  if (!dateString || !timeString) return "Not scheduled";
  
  try {
    // Combine date from the ISO string with the separate time
    const datePart = dateString.split('T')[0]; // Get YYYY-MM-DD part
    const combinedDateTime = `${datePart}T${timeString}`;
    const interviewDate = new Date(combinedDateTime);
    
    return interviewDate.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  } catch (error) {
    return "Invalid date/time";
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
              <th className="p-4 text-sm font-semibold text-gray-600">Interview Mode</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Scheduled Time</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Status</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {candidates.map((candidate) => (
              <React.Fragment key={candidate._id}>
                <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => toggleCandidateDetails(candidate._id)}>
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
                      {candidate.interview?.mode === 'online' ? (
                        <Video className="w-4 h-4 text-blue-500" />
                      ) : (
                        <MapPin className="w-4 h-4 text-green-500" />
                      )}
                      <span className="capitalize">{candidate.interview?.mode || 'Not specified'}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {formatInterviewTime(candidate.interview?.date, candidate.interview?.time)}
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
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAction(candidate._id, "approved", candidate.userId._id);
                      }}
                      className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200"
                    >
                      Approve
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAction(candidate._id, "rejected", candidate.userId._id);
                      }}
                      className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded hover:bg-red-200"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
                {expandedCandidate === candidate._id && (
                  <tr className="bg-gray-50">
                    <td colSpan="6" className="p-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <strong className="text-gray-700">Interview Details:</strong>
                          <div className="mt-2 space-y-2">
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-gray-500" />
                              <span>{formatInterviewTime(candidate.interview?.date, candidate.interview?.time)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Monitor className="w-4 h-4 text-gray-500" />
                              <span className="capitalize">{candidate.interview?.mode || 'Not specified'}</span>
                            </div>
                            {candidate.interview?.mode === 'online' ? (
                              <div className="flex items-center gap-2">
                                <Video className="w-4 h-4 text-gray-500" />
                                <a 
                                  href={candidate.interview?.meetingLink} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline"
                                >
                                  Join Meeting
                                </a>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-gray-500" />
                                <span>{candidate.interview?.location || 'Location not specified'}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div>
                          <strong className="text-gray-700">Candidate Information:</strong>
                          <div className="mt-2 space-y-1">
                            <div>Email: {candidate.userId?.email}</div>
                            <div>Invited on: {new Date(candidate.createdAt).toLocaleDateString()}</div>
                            <div>Status: {candidate.interview?.accepted ? 'Accepted' : 'Pending'}</div>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {candidates.map((candidate) => (
          <div 
            key={candidate._id} 
            className="bg-white rounded-lg shadow border p-4 cursor-pointer"
            onClick={() => toggleCandidateDetails(candidate._id)}
          >
            <div className="flex items-center gap-3 mb-3">
              <img
                src={candidate.userId?.avatar?.url}
                alt={candidate.userId?.name}
                className="w-12 h-12 rounded-full object-cover border"
              />
              <div className="flex-1">
                <h3 className="font-medium text-gray-800">{candidate.userId?.name}</h3>
                <p className="text-sm text-gray-600">{candidate.userId?.email}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="flex items-center gap-1 text-sm text-gray-600">
                {candidate.interview?.mode === 'online' ? (
                  <Video className="w-4 h-4 text-blue-500" />
                ) : (
                  <MapPin className="w-4 h-4 text-green-500" />
                )}
                <span className="capitalize">{candidate.interview?.mode || 'N/A'}</span>
              </div>
              <div className="text-sm text-gray-600">
                {candidate.interview?.scheduled ? (
                  <span className="text-green-600 font-semibold">Scheduled</span>
                ) : (
                  <span className="text-yellow-600 font-semibold">Not Scheduled</span>
                )}
              </div>
            </div>

            {expandedCandidate === candidate._id && (
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span>{formatInterviewTime(candidate.interview?.date, candidate.interview?.time)}</span>
                  </div>
                  {candidate.interview?.mode === 'online' ? (
                    <div className="flex items-center gap-2">
                      <Video className="w-4 h-4 text-gray-500" />
                      <a 
                        href={candidate.interview?.meetingLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Join Meeting
                      </a>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span>{candidate.interview?.location || 'Location not specified'}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <div className="flex space-x-2 mt-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAction(candidate._id, "approved", candidate.userId._id);
                }}
                className="flex-1 px-3 py-2 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200"
              >
                Approve
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAction(candidate._id, "rejected", candidate.userId._id);
                }}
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