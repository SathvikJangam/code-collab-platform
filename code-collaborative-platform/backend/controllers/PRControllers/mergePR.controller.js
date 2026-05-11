import { PRModel } from "../../models/PRModel.js"
import { Repository } from "../../models/RepoModel.js";
import mongoose from "mongoose";

export const mergePRController = async (req, res) => {
    // Start a Session
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        //get userid from token
        const userId = req.userId
        const { prid } = req.params

        //find PR
        const pr = await PRModel.findById(prid)
        if (!pr || pr.status === 'merged' || pr.status === 'closed') {
            return res.status(404).json({ message: "PR not found", success: false })
        }
        const repo = await Repository.findById(pr.repositoryId).session(session);
        if (!repo){
            return res.status(404).json({message:"Repository not found", success:false})
        }

        //check if the user is the author of PR
        if (pr.createdBy.toString() !== userId) {
            return res.status(403).json({ message: "You are not authorised to merge this PR", success: false })
        }
        const targetBranchIndex = repo.branches.findIndex(b => b.name === pr.targetBranch);
        const sourceBranch = repo.branches.find(b => b.name === pr.sourceBranch);

        if (targetBranchIndex === -1 || !sourceBranch) {
            throw new Error("Branch not found in repository");
        }

        // Move commits from source to target branch
        repo.branches[targetBranchIndex].commits.push(...pr.newCommits);

        // Update the 'head' or 'lastModified' of the main branch
        repo.branches[targetBranchIndex].lastCommitAt = Date.now();

        //Update PR status
        pr.status = "merged";
        pr.mergedAt = Date.now();

        // Save the transaction
        await repo.save({ session });
        await pr.save({ session });

        //Commit the changes to the database
        await session.commitTransaction();
        session.endSession();

        //send response
        res.status(200).json({ message: "PR Merged Successfully", success: true });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        res.status(500).json({ message: "Error in merging PR", success: false })
    }
}