import { createPost } from '../services/posts.service.js';
import { upload } from '../middlewares/upload.js';
import { isAuth } from '../middlewares/auth.js';
import { Router } from 'express';
import { feed, deletePost } from '../services/post.service.js';

const postRouter = Router()

//crear post
postRouter.get('/create-post', isAuth, (req, res) => {
    res.render('posts/create-post');
});

postRouter.post('/create-post', isAuth, upload.single('image'), createPost);

//feed 
postRouter.get('/feed', isAuth, feed);

postRouter.get('/hola', isAuth, (req, res) => {
    res.send()
})

postRouter.get('/delete-post/:id', isAuth, deletePost);

// postRouter.get('/delete-post/:id', isAuth, (req, res) =>{
//     //miramos q el post pertenezca al usuario
//     //borrar si el usuario coincide con la cookie <nombre usuario>
// })


export default postRouter;