import { Router } from 'express';
import { isAuth } from '../middlewares/auth.js';
import { listComments, createComment, deleteComment } from '../services/comments.service.js';
const commentRoute = Router()

//nos devueve todo los cometarios de un get
commentRoute.get('/list/:postId', isAuth, listComments); 

//nos permite crear un comentaio de un post
commentRoute.post('/create-comment/:postId', isAuth, createComment);

//eliminar un comentario de un get
commentRoute.get('/delete-comment/:commentId', isAuth, deleteComment);

export default commentRoute;

