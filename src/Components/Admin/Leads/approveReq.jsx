import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import {
  GetSingleSocietyResponses,
  UpdateUserResponseStatus,
} from "../../../Actions/FormResponse";
import { fetchFormBySocietyId } from "../../../Actions/formActions";
import {
  getsocietyBySocietyId,
} from "../../../Actions/societyactions";
import { GetAllSocietyTeams } from "../../../Actions/TeamActions";
import {
  inductionRejection,
  inviteLeadToSociety,
  inviteVPToSociety,
  sendInterviewInvite,
} from "../../../Actions/MemberAction";
import { getSelectedSociety } from "../../../Utils/societyStorage";

const LeadInductionResponses = () => {
  const dispatch = useDispatch();
  const { user, error: userError } = useSelector((state) => state.User);
  const { society, error: societyError } = useSelector((state) => state.SingleSocietyReducer);
  const { error, forms } = useSelector((state) => state.GetSingleSocietyUserResponses);
  const { form, error: formError } = useSelector((state) => state.GetForm);
  const { totalteams : teams, error: teamsError } = useSelector((state) => state.CreateTeams);
  const { societies } = useSelector((state) => state.GetSocieties || {});
  // Error handling for all error slices
  useEffect(() => {
    if (error) {
      const errorMessage = typeof error === "string" ? error : error.message || "Something went wrong (responses)";
      message.error(errorMessage);
      dispatch({ type: "CLEAR_ERRORS" });
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (userError) {
      const errorMessage = typeof userError === "string" ? userError : userError.message || "Something went wrong (user)";
      message.error(errorMessage);
      dispatch({ type: "CLEAR_ERRORS" });
    }
  }, [userError, dispatch]);

  useEffect(() => {
    if (societyError) {
      const errorMessage = typeof societyError === "string" ? societyError : societyError.message || "Something went wrong (society)";
      message.error(errorMessage);
      dispatch({ type: "CLEAR_ERRORS" });
    }
  }, [societyError, dispatch]);

  useEffect(() => {
    if (formError) {
      const errorMessage = typeof formError === "string" ? formError : formError.message || "Something went wrong (form)";
      message.error(errorMessage);
      dispatch({ type: "CLEAR_ERRORS" });
    }
  }, [formError, dispatch]);

  useEffect(() => {
    if (teamsError) {
      const errorMessage = typeof teamsError === "string" ? teamsError : teamsError.message || "Something went wrong (teams)";
      message.error(errorMessage);
      dispatch({ type: "CLEAR_ERRORS" });
    }
  }, [teamsError, dispatch]);

  const [filteredForms, setFilteredForms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [interviewDetails, setInterviewDetails] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedTeamId, setSelectedTeamId] = useState("");
  const [selectedRole, setSelectedRole] = useState("lead");

    const SocietyId = getSelectedSociety();
    const userSociety = societies?.find(soc => soc.societyId?._id === SocietyId);
    const userSocietyRole = userSociety?.role?.toLowerCase();

  // Fetch society and form data
  useEffect(() => {
    if (SocietyId) {
      dispatch(getsocietyBySocietyId(SocietyId));
      dispatch(fetchFormBySocietyId(SocietyId));
    }
  }, [SocietyId, dispatch]);

  // Fetch form responses
  useEffect(() => {
    if (form?._id) {
      dispatch(GetSingleSocietyResponses(form._id));
    }
  }, [SocietyId, form?._id, dispatch]);

  // Filter pending forms
  useEffect(() => {
    if (searchQuery === "") {
      const pendingForms = forms?.filter((f) => f.status === "pending");
      setFilteredForms(pendingForms || []);
    }
  }, [searchQuery, forms]);

  // Accept/Invite
  const handleAcceptClick = async(memberId) => {
    if (userSocietyRole === "admin" || userSocietyRole === "vice-president") {
      setSelectedUserId(memberId);
      setSelectedRole("lead");
      dispatch(GetAllSocietyTeams(SocietyId));
      setIsModalOpen(true);
    } else if (userSocietyRole === "lead") {
      const details = interviewDetails[memberId];
      if (!details?.date || !details?.time) {
        return message.error(
          "Please select date and time before sending invite."
        );
      }

      // Prepare interview details object with all fields
      const interviewData = {
        date: details.date,
        time: details.time,
        mode: details.mode || "in-person",
        location: details.location || "",
        meetingLink: details.meetingLink || ""
      };

      const res = await dispatch(sendInterviewInvite(SocietyId, memberId, interviewData));
      const result = res?.payload || res;
      if (result && result.success) {
        message.success(result.message || "Interview invite sent to member.");
        dispatch(UpdateUserResponseStatus(memberId, form?._id, "interview"))
          .catch(() => message.error("Failed to update interview status."));
      } else {
        message.error(result?.message || "Failed to send interview invite.");
      }
    }
    dispatch(GetSingleSocietyResponses(form?._id));
  };

  // Reject
  const handleRejectClick = (memberId,formId) => {

    dispatch(UpdateUserResponseStatus(memberId, formId, "rejected"));
    dispatch(inductionRejection(SocietyId, memberId));
    if (!error) {
      message.success("Response Rejected Successfully");
      setFilteredForms((prev) =>
        prev.filter((form) => form.userId !== memberId)
      );
    }
  };

  // Handle interview details input
  const handleInterviewChange = (userId, field, value) => {
    setInterviewDetails((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        [field]: value,
      },
    }));
  };

  // Assign team
  const handleTeamAssignment = () => {
    if (selectedRole === "lead" && !selectedTeamId) {
      return message.warning("Please select a team for the lead.");
    }
    if (selectedRole === "lead") {
      dispatch(inviteLeadToSociety(SocietyId, selectedUserId, selectedTeamId))
        .then(() => {
          message.success("Lead invited and assigned to team.");
          setIsModalOpen(false);
          setSelectedTeamId("");
          setSelectedUserId(null);
        })
        .catch(() => {
          message.error("Failed to send invite.");
        });
    } else if (selectedRole === "vice-president") {
      // For vice-president, no team assignment needed
      dispatch(inviteVPToSociety(SocietyId, selectedUserId, null, "vice-president"))
        .then(() => {
          message.success("Vice President invited successfully.");
          setIsModalOpen(false);
          setSelectedTeamId("");
          setSelectedUserId(null);
        })
        .catch(() => {
          message.error("Failed to send invite.");
        });
    }
  };

  // Search filter
  const handleSearch = () => {
    const results = forms
      .filter((f) => f.status === "pending")
      .filter((f) => {
        const emailField = f.responses.find((r) => r.fieldName === "Email");
        return emailField?.value
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase());
      });
    setFilteredForms(results);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="text-center mb-10">
        <img
          src={society?.picture?.url}
          alt="Society Logo"
          className="mx-auto w-24 h-24 rounded-full border-4 border-white shadow-lg"
        />
        <h1 className="text-3xl font-bold mt-4 text-gray-800">
          Member Induction Requests
        </h1>
        <p className="text-gray-600 mt-1">
          Review and take action on pending member applications.
        </p>
      </div>

      {/* Search */}
      <div className="mb-8 max-w-md mx-auto flex items-center gap-3">
        <input
          type="text"
          placeholder="Search by Email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyUp={handleSearch}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {filteredForms.length > 0 ? (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full bg-white shadow-md border rounded-lg">
              <thead className="bg-gray-100 text-gray-700 text-left text-sm uppercase">
                <tr>
                  <th className="py-3 px-6">Name</th>
                  <th className="py-3 px-6">Email</th>
                  <th className="py-3 px-6">Responses</th>
                  <th className="py-3 px-6">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-700 text-sm">
                {filteredForms.map((form) => {
                  const name = form.responses.find(
                    (r) => r.fieldLabel && r.fieldLabel.toLowerCase().includes("name")
                  )?.value;
                  const email = form.responses.find(
                    (r) => r.fieldLabel && r.fieldLabel.toLowerCase().includes("email")
                  )?.value;

                  return (
                    <tr
                      key={form._id}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="py-3 px-6 font-medium">{name}</td>
                      <td className="py-3 px-6">{email}</td>
                      <td className="py-3 px-6">
                        <ul className="list-disc ml-4 space-y-1">
                          {form.responses
                            .filter(
                              (r) =>
                                !(r.fieldLabel && (r.fieldLabel.toLowerCase().includes("name") || r.fieldLabel.toLowerCase().includes("email")))
                            )
                            .map((r, idx) => (
                              <li key={idx}>
                                <span className="font-semibold">
                                  {r.fieldLabel || r.fieldName}:
                                </span>{" "}
                                {r.value}
                              </li>
                            ))}
                        </ul>
                      </td>
                      <td className="py-3 px-6 space-y-2">
                        {userSocietyRole === "lead" && (
                          <div className="flex flex-col gap-2 mb-2">
                            <input
                              type="date"
                              className="border px-2 py-1 rounded-md text-sm"
                              onChange={(e) =>
                                handleInterviewChange(
                                  form.userId,
                                  "date",
                                  e.target.value
                                )
                              }
                              value={
                                interviewDetails[form.userId]?.date || ""
                              }
                            />
                            <input
                              type="time"
                              className="border px-2 py-1 rounded-md text-sm"
                              onChange={(e) =>
                                handleInterviewChange(
                                  form.userId,
                                  "time",
                                  e.target.value
                                )
                              }
                              value={
                                interviewDetails[form.userId]?.time || ""
                              }
                            />
                            <select
                              className="border px-2 py-1 rounded-md text-sm"
                              value={interviewDetails[form.userId]?.mode || "in-person"}
                              onChange={(e) =>
                                handleInterviewChange(
                                  form.userId,
                                  "mode",
                                  e.target.value
                                )
                              }
                            >
                              <option value="in-person">In-Person</option>
                              <option value="online">Online</option>
                            </select>
                            {interviewDetails[form.userId]?.mode === "in-person" ? (
                              <input
                                type="text"
                                placeholder="Location"
                                className="border px-2 py-1 rounded-md text-sm"
                                onChange={(e) =>
                                  handleInterviewChange(
                                    form.userId,
                                    "location",
                                    e.target.value
                                  )
                                }
                                value={
                                  interviewDetails[form.userId]?.location || ""
                                }
                              />
                            ) : (
                              <input
                                type="url"
                                placeholder="Meeting Link"
                                className="border px-2 py-1 rounded-md text-sm"
                                onChange={(e) =>
                                  handleInterviewChange(
                                    form.userId,
                                    "meetingLink",
                                    e.target.value
                                  )
                                }
                                value={
                                  interviewDetails[form.userId]?.meetingLink || ""
                                }
                              />
                            )}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => handleAcceptClick(form.userId)}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded text-sm"
                          >
                            {userSocietyRole === "lead"
                              ? "Send Invite"
                              : "Accept"}
                          </button>
                          <button
                            onClick={() => handleRejectClick(form.userId, form._id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded text-sm"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {filteredForms.map((form) => {
              const name = form.responses.find(
                (r) => r.fieldLabel && r.fieldLabel.toLowerCase().includes("name")
              )?.value;
              const email = form.responses.find(
                (r) => r.fieldLabel && r.fieldLabel.toLowerCase().includes("email")
              )?.value;

              return (
                <div
                  key={form._id}
                  className="bg-white p-4 rounded-lg shadow-md border"
                >
                  <div className="mb-2">
                    <p className="font-bold text-lg">{name}</p>
                    <p className="text-gray-600 text-sm">{email}</p>
                  </div>

                  <details className="mb-3">
                    <summary className="cursor-pointer text-blue-600 text-sm">
                      View Responses
                    </summary>
                    <ul className="list-disc ml-4 mt-2 space-y-1 text-sm">
                      {form.responses
                        .filter(
                          (r) =>
                            !(r.fieldLabel && (r.fieldLabel.toLowerCase().includes("name") || r.fieldLabel.toLowerCase().includes("email")))
                        )
                        .map((r, idx) => (
                          <li key={idx}>
                            <span className="font-semibold">
                              {r.fieldLabel || r.fieldName}:
                            </span>{" "}
                            {r.value}
                          </li>
                        ))}
                    </ul>
                  </details>

                  {userSocietyRole === "lead" && (
                    <div className="flex flex-col gap-2 mb-3">
                      <input
                        type="date"
                        className="border px-2 py-1 rounded-md text-sm w-full"
                        onChange={(e) =>
                          handleInterviewChange(
                            form.userId,
                            "date",
                            e.target.value
                          )
                        }
                        value={interviewDetails[form.userId]?.date || ""}
                      />
                      <input
                        type="time"
                        className="border px-2 py-1 rounded-md text-sm w-full"
                        onChange={(e) =>
                          handleInterviewChange(
                            form.userId,
                            "time",
                            e.target.value
                          )
                        }
                        value={interviewDetails[form.userId]?.time || ""}
                      />
                      <select
                        className="border px-2 py-1 rounded-md text-sm w-full"
                        value={interviewDetails[form.userId]?.mode || "in-person"}
                        onChange={(e) =>
                          handleInterviewChange(
                            form.userId,
                            "mode",
                            e.target.value
                          )
                        }
                      >
                        <option value="in-person">In-Person</option>
                        <option value="online">Online</option>
                      </select>
                      {interviewDetails[form.userId]?.mode === "in-person" ? (
                        <input
                          type="text"
                          placeholder="Location"
                          className="border px-2 py-1 rounded-md text-sm w-full"
                          onChange={(e) =>
                            handleInterviewChange(
                              form.userId,
                              "location",
                              e.target.value
                            )
                          }
                          value={interviewDetails[form.userId]?.location || ""}
                        />
                      ) : (
                        <input
                          type="url"
                          placeholder="Meeting Link"
                          className="border px-2 py-1 rounded-md text-sm w-full"
                          onChange={(e) =>
                            handleInterviewChange(
                              form.userId,
                              "meetingLink",
                              e.target.value
                            )
                          }
                          value={interviewDetails[form.userId]?.meetingLink || ""}
                        />
                      )}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => handleAcceptClick(form.userId)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm w-full"
                    >
                      {userSocietyRole === "lead" ? "Send Invite" : "Accept"}
                    </button>
                    <button
                      onClick={() =>
                        handleRejectClick(form.userId, form.formId)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm w-full"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="text-center mt-12 text-gray-600 text-lg">
          No pending responses available.
        </div>
      )}

      {/* Team Assignment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Assign Role
            </h2>
            <div className="mb-4">
              <label className="block mb-1 font-medium">Select Role</label>
              <select
                className="w-full border px-3 py-2 rounded"
                value={selectedRole}
                onChange={e => setSelectedRole(e.target.value)}
              >
                <option value="lead">Lead</option>
                <option value="vice-president">Vice President</option>
              </select>
            </div>
            {selectedRole === "lead" && (
              <select
                className="w-full border px-3 py-2 rounded mb-4"
                value={selectedTeamId}
                onChange={(e) => setSelectedTeamId(e.target.value)}
              >
                <option value="">Select a team</option>
                {teams?.map((team) => (
                  <option key={team._id} value={team._id}>
                    {team.name}
                  </option>
                ))}
              </select>
            )}
            <div className="flex justify-end space-x-3">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={handleTeamAssignment}
              >
                Send Invite
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadInductionResponses;