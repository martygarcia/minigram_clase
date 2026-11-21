import { login, logout, register} from '../services/auth.service.js';
import { Router } from 'express';

const authRouter = Router()

authRouter.get('/hola', (req, res) => {
    res.send('hola');
})

authRouter.get('/register', (req, res) => {
    res.render('auth/register')
})

authRouter.post('/register', register)

//login rapido
authRouter.get('/login', (req, res) => {
    res.render('auth/login')
})

authRouter.post('/login', login)

authRouter.get('/logout', logout)

export default authRouter;
