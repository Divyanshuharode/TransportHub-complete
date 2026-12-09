const {getTransporterEarningsModel}=require("./earnings.model");
const getTransporterEarnings=async(req,res,next)=>{try{const data=await getTransporterEarningsModel(req.transporterId);return res.status(200).json({success:true,data});}catch(e){next(e);}};
module.exports={getTransporterEarnings};
