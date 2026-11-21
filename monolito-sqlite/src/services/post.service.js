import db from '../database/database.js';

const feed =  (req, res) => {
    const posts = db.prepare(`
        SELECT posts.id, posts.caption, posts.image_filename, users.username
        FROM posts
        INNER JOIN users ON posts.user_id = users.id
        ORDER BY posts.id DESC LIMIT 20
    `).all();

    res.render('posts/feed', { posts });
}

const deletePost =  (req, res) => {
    const { id } = req.params;
    const user = db.prepare('SELECT id FROM users WHERE username = ?')
        .get(req.cookies.username);
    if (!user) return res.redirect('/auth/login');
    const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);
    if (!post) return res.status(404).send('Post no encontrado');
    if (post.user_id !== user.id) return res.status(403).send('No autorizado');

    db.transaction(() => {
        db.prepare('DELETE FROM likes WHERE post_id = ?').run(id);
        db.prepare('DELETE FROM posts WHERE id = ?').run(id);
    })();

    res.redirect('/post/feed');
}

export { feed, deletePost };