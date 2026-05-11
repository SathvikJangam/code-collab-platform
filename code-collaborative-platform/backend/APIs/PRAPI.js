import exp from express
import { verifyToken } from "../middleware/verifyToken.js"
import { createPRController } from "../controllers/PRControllers/createPR.controller.js"
import { updatePRController } from "../controllers/PRControllers/updatePR.controller.js"
import { listPRController } from "../controllers/PRControllers/listPR.controller.js"
import { getPRByIdController } from "../controllers/PRControllers/getPRById.controller.js"
import { deletePRController } from "../controllers/PRControllers/deletePR.controller.js"
import { mergePRController } from "../controllers/PRControllers/mergePR.controller.js"
import { checkRepoAccess } from '../middleware/checkRepoAccess.js';

export const prApp = exp.Router()

//route fro creating PR
prApp.post('/pr',verifyToken,checkRepoAccess,createPRController)

//rotue fro updating PR
prApp.put('/pr/:id',verifyToken,checkRepoAccess,updatePRController)

//route for listing PRs
prApp.get('/prs',verifyToken,listPRController)

//route for getting PR by Id
prApp.get("/pr/:id",verifyToken,checkRepoAccess,getPRByIdController)

//route for deleting PR
prApp.delete("/pr/:id",verifyToken,checkRepoAccess,deletePRController)

//route for merging PR
prApp.post("/pr/:id/merge",verifyToken,checkRepoAccess,mergePRController)