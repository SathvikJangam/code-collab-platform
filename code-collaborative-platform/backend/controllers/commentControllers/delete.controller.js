import { CommentModel  } from "../../models/CommentModel.js"

export const deleteCommentController = async (req,res) => {
    try{
        //get comment id from params
        const commentId = req.params.commentId

        //verify if comment exists
        const existingComment=await CommentMOdel.findById(commentId)
        if(!existingComment){
            return res.status(404).json({message:"Comment Not found", success:false})
        }

        //chekc the author of comment

    }catch(err){
        res.status(500).json({message:"Error in deleting the comment", success:false})
    }
}