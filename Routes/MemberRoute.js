const express=require("express");
const router=express.Router();

const { isAuthenticatedUser } = require("../Middleware/auth");
const { updateSocietyMember } = require("../Controllers/SocietyMemberController");


router
  .route("/updateMember/:memberId")
  .put(isAuthenticatedUser("admin"), updateSocietyMember);

  
module.exports = router;