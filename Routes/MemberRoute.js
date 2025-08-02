const express=require("express");
const router=express.Router();

const { isAuthenticatedUser } = require("../Middleware/auth");
const { updateSocietyMember, GetLeadsoftheSociety, updateLeadWithTeamId, updateMemberofSociety, GetMembersofSocietybyId, inviteLead, sendInterviewInvite } = require("../Controllers/SocietyMemberController");


router
  .route("/updateMember/:memberId")
  .put(isAuthenticatedUser("admin"), updateSocietyMember);

  router
  .route("/updateLead/:memberId")
  .put(isAuthenticatedUser("admin"), updateLeadWithTeamId);

  router
  .route("/getLeads/:societId")
  .post(isAuthenticatedUser("admin"), GetLeadsoftheSociety);
  
  router
  .route("/get-members-of-Society/:societId")
  .post(isAuthenticatedUser("admin"), GetMembersofSocietybyId);

   router
  .route("/invite-lead/:societyId/:userId")
  .post(isAuthenticatedUser("admin"), inviteLead);

  router
  .route("/send-interview-request/:societyId/:userId")
  .post(isAuthenticatedUser("admin"), sendInterviewInvite);


  
module.exports = router;