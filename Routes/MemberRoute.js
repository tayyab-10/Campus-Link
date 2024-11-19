const express=require("express");
const router=express.Router();

const { isAuthenticatedUser } = require("../Middleware/auth");
const { updateSocietyMember, GetLeadsoftheSociety } = require("../Controllers/SocietyMemberController");


router
  .route("/updateMember/:memberId")
  .put(isAuthenticatedUser("admin"), updateSocietyMember);

  router
  .route("/getLeads/:societId")
  .post(isAuthenticatedUser("admin"), GetLeadsoftheSociety);

  
module.exports = router;