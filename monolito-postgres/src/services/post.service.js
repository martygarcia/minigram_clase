import db from '../database/database.js';

const feed =  async (req, res) => {
    const sentencia = `
        SELECT posts.id, posts.caption, posts.image_filename, users.username
        FROM posts
        INNER JOIN users ON posts.user_id = users.id
        ORDER BY posts.id DESC LIMIT 20
    `;
    const result = await db.query(sentencia);
    const posts = result.rows;

    res.render('posts/feed', { posts });
}

const deletePost =  async (req, res) => {
    const { id } = req.params;

    const sentenciaUser = 'SELECT id FROM users WHERE username = $1';
    const valoresUser = [req.cookies.username];
    const resultUser = await db.query(sentenciaUser, valoresUser);
    const user = resultUser.rows[0];
    if (!user) return res.redirect('/auth/login');

    const sentenciaPost = 'SELECT * FROM posts WHERE id = $1';
    const valoresPost = [id];
    const resultPost = await db.query(sentenciaPost, valoresPost);
    const post = resultPost.rows[0];
    if (!post) return res.status(404).send('Post no encontrado');
    if (post.user_id !== user.id) return res.status(403).send('No autorizado');

    // en postgres la transaccion se hace con un cliente dedicado
    const client = await db.connect();
    try {
        await client.query('BEGIN');
        await client.query('DELETE FROM likes WHERE post_id = $1', [id]);
        await client.query('DELETE FROM posts WHERE id = $1', [id]);
        await client.query('COMMIT');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }

    res.redirect('/post/feed');
}

export { feed, deletePost };
