const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const ErrorHandler = require("../utiles/Errorhandler");
const Member=require("../Model/SocietyMember")


exports.updateSocietyMember=catchAsyncErrors(async(req,res,next)=>{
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
})

exports.GetLeadsoftheSociety = catchAsyncErrors(async (req, res, next) => {
    const { societyId } = req.params;
    const { role } = req.body;

    // Find leads with the specified role and societyId
    const leads = await Member.find({ role, societyId });

    if (!leads || leads.length === 0) {
        return res.status(404).json({ message: 'Please appoint some leads for the Society' });
    }

    res.status(200).json({ success: true, leads });
});

exports.updateLeadWithTeamId=catchAsyncErrors(async(req,res,next)=>{
  const { memberId,teamId } = req.params;
  const { role } = req.body;
  
  // Update the member's role in the database
  const updatedMember = await Member.findByIdAndUpdate(
    memberId,
    teamId,
    { role },
    { new: true }
  );

  if (!updatedMember) {
    return res.status(404).json({ message: 'Member not found' });
  }

  res.status(200).json({ success: true, member: updatedMember });  
})

