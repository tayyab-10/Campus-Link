import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { getMembersofTeambyId, getTeambyID } from "../../Actions/TeamActions";
import { Avatar } from "antd";

const TeamPage = () => {
  const dispatch = useDispatch();
  const { teamId } = useParams();
  const navigate = useNavigate();

  const { team, loading, error } = useSelector((state) => state.CreateTeams || {});
  const { teamMembers:members } = useSelector((state) => state.getTeamMembers || {});

  useEffect(() => {
    if (teamId) {
      dispatch(getTeambyID(teamId));
      dispatch(getMembersofTeambyId(teamId));
    }
  }, [dispatch, teamId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="text-blue-600 text-lg font-semibold">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h2 className="text-xl font-bold text-red-600 mb-2">Error</h2>
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h2 className="text-xl font-bold text-gray-600 mb-2">Team Not Found</h2>
        <p className="text-gray-500">The team you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-6 px-2 sm:px-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl border border-blue-100 p-4 sm:p-8 flex flex-col gap-6 sm:gap-8">
         {/* Team Header with responsive society image */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gray-100 overflow-hidden flex items-center justify-center">
                {team.societyId?.picture?.url ? (
                  <img
                    src={team.societyId.picture.url}
                    alt={team.societyId.Societyname}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-2xl sm:text-3xl text-gray-400 font-bold">
                    {team.societyId?.Societyname?.charAt(0)}
                  </span>
                )}
              </div>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{team.name}</h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-blue-600 font-medium">{team.societyId?.Societyname}</span>
                <span className="text-gray-400 hidden sm:inline">•</span>
                <span className="text-gray-600">{team.societyId?.university}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main info row: Description, President, Email, Society Description */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {/* Description */}
          <div className="flex flex-col gap-2 lg:col-span-1">
            <h3 className="text-sm font-medium text-gray-500 mb-1">DESCRIPTION</h3>
            <p className="text-gray-800 whitespace-pre-line">{team.description || "No description provided."}</p>
          </div>
          {/* President */}
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-medium text-gray-500 mb-1">PRESIDENT</h3>
            <p className="text-gray-900 font-semibold">{team.societyId?.PresidentName || "N/A"}</p>
          </div>
          {/* Email */}
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-medium text-gray-500 mb-1">EMAIL</h3>
            <p className="text-gray-900 font-semibold">{team.societyId?.email || "N/A"}</p>
          </div>
          {/* Society Description */}
          <div className="flex flex-col gap-2 lg:col-span-1">
            <h3 className="text-sm font-medium text-gray-500 mb-1">SOCIETY DESCRIPTION</h3>
            <p className="text-gray-800 whitespace-pre-line">{team.societyId?.description || "No description provided."}</p>
          </div>
        </div>


        {/* Members List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Team Members ({members?.length || 0})</h2>
          </div>
          
          {members && members.length > 0 ? (
            <div className="divide-y divide-gray-200">
              <div className="hidden sm:grid grid-cols-12 gap-4 px-10 py-3 bg-gray-50 text-sm font-medium text-gray-500 uppercase tracking-wider">
                <div className="col-span-4">Name</div>
                <div className="col-span-3">Email</div>
                <div className="col-span-3 ml-52">Role</div>
              </div>
              
              {members.map((member) => (
                <div key={member._id} className="grid grid-cols-1 sm:grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50 transition-colors items-center">
                  <div className="col-span-4 flex items-center">
                    <Avatar
                      src={member?.userId?.avatar?.url}
                      className="h-10 w-10 mr-3"
                    >
                      {member?.userId?.name?.charAt(0)}
                    </Avatar>
                    <span className="font-medium text-gray-900">{member?.userId?.name}</span>
                  </div>
                  <div className="col-span-3 flex items-center text-gray-600">
                    {member?.userId?.email}
                  </div>
                  <div className="col-span-3 flex items-center justify-end">
                    <span className={`inline-flex items-center px-4 py-1 rounded-full text-xs font-medium ${
                      member?.role === 'lead' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {member?.role || 'member'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-gray-500">
              No members added to this team yet.
            </div>
          )}
        </div>

        {/* Society info at bottom, responsive image */}
        <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
            {team.societyId?.picture?.url ? (
              <img
                src={team.societyId.picture.url}
                alt={team.societyId.Societyname}
                className="h-full w-full object-cover"
                style={{ minWidth: '48px', minHeight: '48px', maxWidth: '80px', maxHeight: '80px' }}
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-gray-500 text-2xl font-bold">
                {team.societyId?.Societyname?.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h4 className="font-medium text-gray-900 text-lg">{team.societyId?.Societyname}</h4>
            <p className="text-sm text-gray-500">{team.societyId?.university}</p>
            <p className="text-sm text-gray-500 mt-1">President: {team.societyId?.PresidentName}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;