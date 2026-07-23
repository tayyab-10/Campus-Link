const express=require("express");
const router=express.Router();

const { isAuthenticatedUser } = require("../Middleware/auth");
const { updateSocietyMember, GetLeadsoftheSociety, updateLeadWithTeamId,  GetMembersofSocietybyId, inviteLead, sendInterviewInvite,  getUserStatusInSociety, updateSocietyMemberByUserId, InductionRejectionMail, sendInterviewRejectionMail, sendAcceptanceEmail, inviteVicePresident } = require("../Controllers/SocietyMemberController");


router
  .route("/updateMember/:memberId")
  .put(isAuthenticatedUser("admin"), updateSocietyMember);

  router
  .route("/updateMember/:societyId/:userId")
  .put(isAuthenticatedUser("user"), updateSocietyMemberByUserId);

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
  .route("/get-user-status")
  .post(isAuthenticatedUser("user"), getUserStatusInSociety);

   router
  .route("/invite-lead/:societyId/:userId")
  .post(isAuthenticatedUser("admin"), inviteLead);
  
   router
  .route("/invite-vicePresident/:societyId/:userId")
  .post(isAuthenticatedUser("admin"), inviteVicePresident);

  router
  .route("/send-interview-request/:societyId/:userId")
  .post(isAuthenticatedUser("lead"), sendInterviewInvite);

  router
  .route("/inductionRejection/:societyId/:userId")
  .post(isAuthenticatedUser("lead"), InductionRejectionMail);

  router
  .route("/interviewRejection/:societyId/:userId")
  .post(isAuthenticatedUser("lead"), sendInterviewRejectionMail);

  router
  .route("/selected/:societyId/:userId")
  .post(isAuthenticatedUser("lead"), sendAcceptanceEmail);


  
module.exports = router;