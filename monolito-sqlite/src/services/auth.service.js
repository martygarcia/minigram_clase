import bcrypt from 'bcrypt';
import db from '../database/database.js';

//login
export const login = (req, res) => {
    const {username, password } = req.body
    console.log(username, password)

    const user = db.prepare('select * from users where username = ?').get(username)

    if(!user || !bcrypt.compareSync(req.body.password, user.password)) {
        return res.status(400).send('Credenciales inválidas')
    }

    console.log(username)
    res.cookie('username', username, { maxAge: 900000, httpOnly: true });
    res.send('login Correcto')
}

//logout
export const logout = (req, res) => {
    res.clearCookie('username');
    res.send('Sesión cerrada correctamente')
}

//register 
export const register = async (req, res) => {
    const {username, email, password } = req.body
    console.log(username, email, password)

    //hash de contra
    const saltRound = 10;
    const hashedPassword = await bcrypt.hash(password, saltRound)

    //comprobar si el user existe
    const userExiste = db.prepare('select * from users where username = ? OR email = ?').get(username, email)

    if(userExiste) {
        return res.status(400).send('El usuario o el correo ya existe')
    }

    const stmt = db.prepare('INSERT INTO users (username, password, email) VALUES (?, ?, ?)');
    stmt.run(username, hashedPassword, email);

    //le metemos las cookies 
    res.cookie('username', username, { maxAge: 900000, httpOnly: true });
    res.send(' Registro correcto');
}