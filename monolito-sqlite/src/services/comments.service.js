import db from '../database/database.js';

const listComments = (req, res) => {
    const username = req.cookies.username;

    const user = db.prepare('SELECT id FROM users WHERE username = ?').get(req.cookies.username);
    if (!user) return res.redirect('/auth/login');

    const comments = db.prepare('SELECT comments.id, comments.content, comments.user_id, users.username FROM comments INNER JOIN users ON comments.user_id = users.id WHERE comments.post_id = ?').all(req.params.postId);
    res.json({ comments: comments.map(comment => ({ id: comment.id, content: comment.content, username: comment.username, isOwner: comment.user_id === user.id })) });
}

const createComment = (req, res) =>{
    const username = req.cookies.username;

    const user = db.prepare('SELECT id FROM users WHERE username = ?').get(req.cookies.username);
    if (!user) return res.redirect('/auth/login');

    const post = db.prepare('insert into comments (user_id, post_id, content) values (?, ?, ?)').run(user.id, req.params.postId, req.body.content);
    res.redirect(`/post/feed`);
}

const deleteComment = (req, res) => {
    const username = req.cookies.username;

    const user = db.prepare('SELECT id FROM users WHERE username = ?').get(req.cookies.username);
    if (!user) return res.redirect('/auth/login');

    const comment = db.prepare('SELECT * FROM comments WHERE id = ?').get(req.params.commentId);
    if (!comment) return res.status(404).send('Comentario no encontrado');
    if (comment.user_id !== user.id) return res.status(403).send('No autorizado');

    db.prepare('DELETE FROM comments WHERE id = ?').run(req.params.commentId);
    res.redirect(`/post/feed`);
}

export { listComments, createComment, deleteComment };