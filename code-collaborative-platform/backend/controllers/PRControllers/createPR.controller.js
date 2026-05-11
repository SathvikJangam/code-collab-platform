import { PRModel } from "../../models/PRModel.js"

export const createPRController = async (req,res)=>{
    try{
        //get PR data from req body
        const newPR = req.body

        //add createdBy from tpken to PR data
        newPR.createdBy = req.user?.id

        //check if user is present in token
        if(!newPR.createdBy){
            return res.status(400).json({message:"User ID not found in the request",success:false})
        }

        //create new PR in the datatbase
        const newPRDocument = new PRModel(newPR)
        const result = await newPRDocument.save()

        //send response
        return res.status(200).json({message:"PR Created Successfuly",success:true})

    } catch (error) {
        console.error("Error creating PR:", error)
        return res.status(500).json({message:"Internal server error",success:false})
    }
}