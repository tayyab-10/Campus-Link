const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const ErrorHandler = require("../utiles/Errorhandler");
const Member=require("../Model/SocietyMember")


exports.updateSocietyMember=catchAsyncErrors(async(req,res,next)=>{
    try {
        const { memberId } = req.params;
        const { role } = req.body;
        
        // Update the member's role in the database
        const updatedMember = await Member.findByIdAndUpdate(
          memberId,
          { role },
          { new: true }
        );
    
        if (!updatedMember) {
          return res.status(404).json({ message: 'Member not found' });
        }
    
        res.status(200).json({ success: true, member: updatedMember });
      } catch (error) {
        res.status(500).json({ success: false, error: error.message });
      }
})
