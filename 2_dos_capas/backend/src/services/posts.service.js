import db from '../database/database.js';

//create post
export const createPost = async(req, res) => {
    if(!req.file){
        return res.status(400).send('No se ha subido ninguna imagen');
    }

    const {caption} = req.body;
    const usuario = req.cookies.username;

    //consutamos el user id del usuario q esta creando el post 
    const sentenciaUser = 'SELECT * FROM users WHERE username = $1';
    const valoresUser = [usuario];
    const resultUser = await db.query(sentenciaUser, valoresUser);
    const user = resultUser.rows[0];

    if (!user) return res.redirect('/auth/login');
    const userId = user.id;

    //guardamos el post en la base de datos
    const sentenciaInsert = 'INSERT INTO posts (user_id, caption, image_filename) VALUES ($1, $2, $3)';
    const valoresInsert = [userId, caption, req.file.filename];
    await db.query(sentenciaInsert, valoresInsert);

    res.send('Post creado correctamente');
}
