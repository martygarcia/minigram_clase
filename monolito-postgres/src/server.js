import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import  mainRouter  from './routers/main.route.js';
import authRouter  from './routers/auth.route.js';
import postRouter  from './routers/post.router.js';
import { addUserToLocals } from './middlewares/auth.js';
import likesRoute from './routers/like.route.js';
import commentRoute from './routers/comment.route.js';

const app = express()
const port = 3000

app.set('view engine', 'ejs');
app.set('views', path.join(import.meta.dirname, 'views'));
app.use(express.urlencoded({ extended: true}))
app.use(express.json())
app.use(cookieParser())
app.use(addUserToLocals); // Middleware para agregar el usuario a res.locals

app.use('/', mainRouter); //Rutas de la ap
app.use('/auth', authRouter); //Rutas de autenticación
app.use('/post', postRouter); //Rutas de posts
app.use('/like', likesRoute); //Rutas de archivos estáticos
app.use('/comment', commentRoute); //Rutas de comentarios
app.use('/uploads', express.static('uploads')); //Rutas de archivos estáticos

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
})