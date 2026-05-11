import { PRModel } from "../../models/PRModel.js"

export const listPRController = async (req,res) => {
    try{
        //get UserID from token
        const uid = req.user?.id || req.user?._id 

        //check if user is present in the token
        if(!uid){
            return res.status(400).json({message:"Please Login first", success:false})
        }

        //fetch all PRs connected to the User
        const PRs = await PRModel.find({ createdBy: uid }).populate("Repository").sort({createdAt:-1});
        res.status(200).json({message:"PRs fetched Successfully", success:true, data:PRs })

    }catch(error){
        res.status(500).json({message:"Error in fetching PRs", success:false})
    }
}