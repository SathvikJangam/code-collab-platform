import { PR } from "../../models/PRModel.js"

export const updatePRController = async (req,res) => {
    try{
        //get userID from token
        const uid = req.user?.id || req.user?._id

        //check if User is present in the token
        if(!uid){
            return res.status(500).json({message:"Please Login First", success:false})
        }

        //get PR Id from params
        const { id } = req.params

        //get PR Details from the body
        const prDetails = req.body

        //find PR by ID and update
        const updatePR = await PRModel.findByIdAndUpdate(id,prDetails,{ new:true })
        if(!updatePR){
            res.status(400).json({message:"PR Not found",success:false})
        }

        //send response
        res.status(200).json({message:"PR Updates Successfully", success:true, data:updatePR})
    }catch(error){
        res.status(500).json({message:"Error in Updating PR", success:false})
    }
}