import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { AddMemberTosociety } from "../../Actions/societyactions";
import { AddMembertoTeam } from "../../Actions/TeamActions";
import { UpdateUserResponseStatus } from "../../Actions/FormResponse";
import { fetchFormBySocietyId } from "../../Actions/formActions";

import Loader from "../Loader/Loader";

const InviteConfirm = () => {
  const { societyId, userId, teamId } = useParams();
  const [status, setStatus] = useState("loading");
  const [stepDone, setStepDone] = useState(false); 
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { form } = useSelector((state) => state.GetForm);


  useEffect(() => {
    const processInvitation = async () => {
      try {
        await dispatch(AddMemberTosociety(societyId, userId, teamId, "lead","approved"));
        await dispatch(AddMembertoTeam(teamId, userId, "lead"));
        await dispatch(fetchFormBySocietyId(societyId));
        setStepDone(true);
      } catch (error) {
        console.error("Step 1 failed:", error);
        setStatus("error");
      }
    };

    processInvitation();
  }, [dispatch, societyId, userId, teamId]);

  useEffect(() => {
    const finalizeInvitation = async () => {
      try {
        if (stepDone && form && form._id) {
          await dispatch(UpdateUserResponseStatus(userId, form._id, "approved"));
          setStatus("success");
          setTimeout(() => navigate("/login"), 3000);
        }
      } catch (err) {
        console.error("Step 2 failed:", err);
        setStatus("error");
      }
    };

    finalizeInvitation();
  }, [stepDone, form, dispatch, userId, navigate]);

  // UI
  return (
    <div className="flex items-center justify-center h-screen">
      {status === "loading" && (
        <div className="text-center space-y-2">
          <Loader />
          <p className="text-gray-600">Confirming your invitation...</p>
        </div>
      )}
      {status === "success" && (
        <div className="text-center text-green-600 text-xl">
          ✅ Invitation confirmed! Redirecting...
        </div>
      )}
      {status === "error" && (
        <div className="text-center text-red-600 text-xl">
          ❌ Something went wrong. Please contact support.
        </div>
      )}
    </div>
  );
};

export default InviteConfirm;
