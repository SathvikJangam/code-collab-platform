import { commentModel } from "../../models/CommentModel/js"

export const getCommentsController = async (req,res) => {
    try{
        //get comments from a file using file id
        const addedComments = await commentModel.find({file:req.params.fileId}).populate('user','username')
        //if no comments
        if(!addedComments){
            return res.status(404).json({message:"NO comments found", success:false})
        }
        res.status(200).json({message:"Comments fetched successfully", payload:addedComments})
    } catch(err){
        res.status(500).json({message:"Error in fetching comments"})
    }
}