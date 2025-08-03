import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import { GetSingleSocietyResponses, UpdateUserResponseStatus } from "../../../Actions/FormResponse";
import { clearError, fetchFormBySocietyId } from "../../../Actions/formActions";
import { AddMemberTosociety, getUserSocieties } from "../../../Actions/societyactions";
import { AddMembertoTeam, GetAllSocietyTeams } from "../../../Actions/TeamActions";
import UserOptions from "./SpeedDial";
import { inviteLeadToSociety, sendInterviewInvite } from "../../../Actions/MemberAction";
import { getSelectedSociety } from "../../../Utils/societyStorage";

const LeadInductionResponses = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.User);
  const { societies } = useSelector((state) => state.GetSocieties);
  const { error, forms } = useSelector((state) => state.GetSingleSocietyUserResponses);
  const {form}=useSelector((state)=>state.GetForm)
  const {teams}=useSelector((state)=>state.CreateTeams)

  const [filteredForms, setFilteredForms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [interviewDetails, setInterviewDetails] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedTeamId, setSelectedTeamId] = useState("");



  const SocietyId = getSelectedSociety();

  useEffect(() => {
    if (SocietyId) {
      dispatch(fetchFormBySocietyId(SocietyId));
    }
  }, [SocietyId, dispatch]);

  useEffect(() => {
    if (SocietyId ) {
      dispatch(GetSingleSocietyResponses(form?._id));
    }
  }, [societies, dispatch]);

  useEffect(() => {
  if (searchQuery === "") {
    const pendingForms = forms?.filter((form) => form.status === "pending");
    setFilteredForms(pendingForms || []);
  }
}, [searchQuery, forms]);

  const handleAcceptClick = (memberId) => {
  if (user?.role === "admin") {
     setSelectedUserId(memberId);
    dispatch(GetAllSocietyTeams(SocietyId));
    setIsModalOpen(true);
  } else if (user?.role === "lead") {
    const details = interviewDetails[memberId];
    if (!details?.date || !details?.time) {
      return message.error("Please select date and time before sending invite.");
    }

    dispatch(sendInterviewInvite(SocietyId, memberId, details.date, details.time))
    dispatch(UpdateUserResponseStatus(memberId,form?._id,"interview"))
      .then(() => message.success("Interview invite sent to member."))
      .catch(() => message.error("Failed to send interview invite."));
  }
};


  const handleRejectClick = (formId, memberId) => {
   
    dispatch(UpdateUserResponseStatus(memberId, formId, "rejected"));
    if (!error) {
      message.success("Response Rejected Successfully");
      setFilteredForms((prev) => prev.filter((form) => form.userId !== memberId));
    }
  };

  const handleInterviewChange = (userId, field, value) => {
  setInterviewDetails((prev) => ({
    ...prev,
    [userId]: {
      ...prev[userId],
      [field]: value,
    },
  }));
};

const handleTeamAssignment = () => {
  if (!selectedTeamId) {
    return message.warning("Please select a team first.");
  }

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
};


  const handleSearch = () => {
  const results = forms
    .filter((form) => form.status === "pending")
    .filter((form) => {
      const emailField = form.responses.find((r) => r.fieldName === "Email");
      return emailField?.value
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());
    });

  setFilteredForms(results);
};


return (
    <div className="max-w-7xl mx-auto px-6 py-10 bg-gray-50 min-h-screen">
  
  {societies?.length > 0 && (
    <div className="text-center mb-10">
      <img
        src={societies[0]?.societyId?.picture.url}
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
  )}

  {/* Search Bar */}
  <div className="mb-8 max-w-md mx-auto flex items-center gap-3">
    <input
      type="text"
      placeholder="Search by Email..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
    />
  </div>

  {/* Table */}
  {filteredForms.length > 0 ? (
    <div className="overflow-x-auto">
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
          {filteredForms
            .filter((form) =>
              form.responses
                .find((r) => r.fieldName === "Email")
                ?.value.toLowerCase()
                .includes(searchQuery.toLowerCase())
            )
            .map((form) => {
              const name = form.responses.find(
                (r) => r.fieldName === "Name"
              )?.value;
              const email = form.responses.find(
                (r) => r.fieldName === "Email"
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
                            r.fieldName !== "Name" &&
                            r.fieldName !== "Email"
                        )
                        .map((r, idx) => (
                          <li key={idx}>
                            <span className="font-semibold">
                              {r.fieldName}:
                            </span>{" "}
                            {r.value}
                          </li>
                        ))}
                    </ul>
                  </td>

                  <td className="py-3 px-6 space-y-2">
                    {/* If user is lead, show date and time inputs */}
                    {user?.role === "lead" && (
                      <div className="flex flex-col gap-2 mb-2">
                        <input
                          type="date"
                          className="border px-2 py-1 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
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
                          className="border px-2 py-1 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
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
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleAcceptClick(form.userId)}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded text-sm"
                      >
                        {user?.role === "lead" ? "Send Invite" : "Accept"}
                      </button>
                      <button
                        onClick={() =>
                          handleRejectClick(form._id, form.userId)
                        }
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
      {isModalOpen && (
  <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Assign Team to Lead
      </h2>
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
    
  ) : (
    <div className="text-center mt-12 text-gray-600 text-lg">
      No pending responses available.
    </div>
  )}
</div>

  );
};

export default LeadInductionResponses;