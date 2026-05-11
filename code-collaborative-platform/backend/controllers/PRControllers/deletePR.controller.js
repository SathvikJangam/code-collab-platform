import { PRModel } from "../../models/PRModel.js"

export const deletePRController = async (req,res) => {
    try{
        //get PR ID from req
        const prid = req.params.id

        //get user id from token
        const uid = req.user?.id || req.user?._id

        //check if user is present int he token
        if(!uid){
            return res.status(400).json({message:"User ID not found in the request", success:false})
        }

        //check if the user is the creater of PR
        const pr = await PRModel.findById(prid)
        if(!pr){
            return res.status(400).json({message:"PR not found",success:false})
        }
        if(pr.createdBy.toString() !== uid.toString()){
            return res.status(403).json({message:"Only creator can delete the PR",success:false})
        }

        //delete the PR
        await PRModel.findByIdAndDelete(prid)

        //send response
        return res.status(200).json({message:"PR Deleted Successfully",success:true})

    }catch(error){
        res.status(500).json({message:"Error in deleting PR", success:false})
    }
}