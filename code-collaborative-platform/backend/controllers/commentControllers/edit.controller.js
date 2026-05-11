import {CommentModel} from '../../models/CommentModel.js'

export const editCommentController = async (req,res) => {
    try{
        //get comment id form params
        const { commmentId } = req.params

        //get new content from body
        const { content } = req.body

        //validate content
        if(!content){
            return res.status(400).json({message:"Comment content is required"})
        }

        //Verify Comment exists
        const existingComment = await CommentModel.findById(commentId)
        if(!existingComment){
            return res.status(404).json({message:"Comment not found"})
        }
        
        //Check the author of comment
        const uid=req.user?.id || req.user?._id
        if(existingComment.user.toString() !== uid){
            return res.status(403).json({message:"You are not Authorised to edit this comment"})
        }

        //Find comment and Update
        const updatedComment = await CommentModel.findByIdAndUpdate(commentId,{content},{new:true})
        res.status(200).json({message:"Comment Updated Successfully", payload:updatedComment})

    }catch(err){
        res.status(500).json({message:"Error in editing the comment"})
    }
}