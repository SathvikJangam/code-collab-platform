import exp from 'express';
import { addCommentController } from '../controllers/commentControllers/add.controller.js';

import { verifyToken } from '../middleware/verifyToken.js';

export const commentApp = exp.Router();
commentApp.use(verifyToken);

commentApp.post('/comment', addCommentController);
/*
commentApp.put("/comments:/commentId:", editCommentController);
commentApp.get('/comments/:fileId', getCommentsController);
commentApp.delete('/comments/:commentId', deleteCommentController);
*/