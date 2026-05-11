import { PRModel } from "../../models/PRModel.js"

export const getPRByIdController = async (req,res) => {
    try{
        //get PRModel forn req
        const prid =  req.params.id
        
        //get user id from token
        const uid = req.user?.id || req.user?._id

        //check if the user is present in the token
        if(!uid){
            return res.status(400).json({message:"Please login first", success:false})
        }

        //find PRModel by ID
        const pr = await PRModel.findById(prid)

        //check if PRModel exists
        if(!pr){
            return res.status(404).json({message:"PRModel not found", success:false})
        }

        //Check if req user is creator or reviewer
        if(pr.createdBy.toString() === req.user?.id.toString() || pr.reviewers.includes(req.user?.id.toString())){
            return res.status(200).json({message:"PRModel Found", data:pr, success:true})
        }

        //if not, deny permission
        return res.status(403).json({message:"Acess Denied", success:false})

    }catch(error){
        res.status(500).json({message:"Error in fetching PRModel", success:false})
    }
}