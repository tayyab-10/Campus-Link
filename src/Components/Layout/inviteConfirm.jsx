import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { AddMemberTosociety } from "../../Actions/societyactions";
import { AddMembertoTeam } from "../../Actions/TeamActions";
import { UpdateUserResponseStatus } from "../../Actions/FormResponse";
import { fetchFormBySocietyId } from "../../Actions/formActions";

import Loader from "../Loader/Loader";
import { updateMemberRole, updateMemberRolebyuserId } from "../../Actions/MemberAction";

const InviteConfirm = () => {
  const { societyId, userId, teamId } = useParams();
  // If teamId is 'vice-president', treat as VP invite
  const [status, setStatus] = useState("loading");
  const [stepDone, setStepDone] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { form } = useSelector((state) => state.GetForm);
  
  // Determine invite type: if teamId exists and not VP, it's a member invite; else, lead or VP invite
  const isMemberInvite = Boolean(teamId && teamId !== 'vice-president');
  const isVicePresidentInvite = teamId === 'vice-president';

  console.log("Invite params:", teamId );

  // Process the initial invitation (step 1)
  const processInvitation = useCallback(async () => {
    try {
      if (isMemberInvite) {
        // President inviting member: add to society, add to team, fetch form
        await dispatch(AddMemberTosociety(societyId, userId, teamId, "lead", "approved"));
        await dispatch(AddMembertoTeam(teamId, userId, "lead"));
        await dispatch(fetchFormBySocietyId(societyId));
      } else if (isVicePresidentInvite) {
        // President inviting vice president: add to society, set role as vice-president, no team
        await dispatch(AddMemberTosociety(societyId, userId, null, "vice-president", "approved"));
        await dispatch(fetchFormBySocietyId(societyId));
      } else {
        // Lead inviting: add to society only, fetch form
        await dispatch(updateMemberRolebyuserId(societyId, userId, "member","interview"));
        await dispatch(fetchFormBySocietyId(societyId));
      }
      setStepDone(true);
    } catch (error) {
      console.error("Step 1 failed:", error);
      setStatus("error");
    }
  }, [dispatch, societyId, userId, teamId, isMemberInvite, isVicePresidentInvite]);

  // Finalize the invitation (step 2)
  const finalizeInvitation = useCallback(async () => {
    try {
      if (form && form._id) {
        let statusToUpdate = "interview";
        if (isMemberInvite) statusToUpdate = "approved";
        if (isVicePresidentInvite) statusToUpdate = "approved";
        await dispatch(UpdateUserResponseStatus(userId, form._id, statusToUpdate));
        setStatus("success");
        setTimeout(() => navigate("/login"), 3000);
      }
    } catch (err) {
      console.error("Step 2 failed:", err);
      setStatus("error");
    }
  }, [form, dispatch, userId, navigate, isMemberInvite, isVicePresidentInvite]);

  // Effect for step 1
  useEffect(() => {
    processInvitation();
  }, [processInvitation]);

  // Effect for step 2
  useEffect(() => {
    if (stepDone && form) {
      finalizeInvitation();
    }
  }, [stepDone, form, finalizeInvitation]);

  // Render UI based on status
  const renderContent = () => {
    switch (status) {
      case "loading":
        return (
          <div className="text-center space-y-2">
            <Loader />
            <p className="text-gray-600">Confirming your invitation...</p>
          </div>
        );
      case "success":
        return (
          <div className="text-center text-green-600 text-xl">
            ✅ Invitation confirmed! Redirecting...
          </div>
        );
      case "error":
        return (
          <div className="text-center text-red-600 text-xl">
            ❌ Something went wrong. Please contact support.
          </div>
        );
      default:
        return (
          <div className="text-center space-y-2">
            <Loader />
            <p className="text-gray-600">Processing...</p>
          </div>
        );
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      {renderContent()}
    </div>
  );
};

export default InviteConfirm;