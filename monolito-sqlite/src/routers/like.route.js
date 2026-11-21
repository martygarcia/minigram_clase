import { Router } from 'express';
import { isAuth } from '../middlewares/auth.js';
import db from '../database/database.js';
import { countLikes, switchLike, doILike } from '../services/likes.service.js';
const likesRoute = Router()

//metodos

//devulve cintador de likes
likesRoute.get('/count/:postId', isAuth, countLikes);

//nos permite cargar los likes de un post especifico
likesRoute.get('/switch-like/:postId', isAuth, switchLike);

//nos da si el usuario en especifico a q le ha dado like
likesRoute.get('/doILike/:postId', isAuth, doILike);

//al dina exoirtamos el router
export default likesRoute;