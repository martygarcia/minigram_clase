import db from '../database/database.js';

const countLikes = (req, res) => {
    const count = db.prepare('SELECT COUNT(*) as count FROM likes WHERE post_id = ?').get(req.params.postId);
    res.json({ count: count.count });
};

const switchLike =  (req, res) => {
    const username = req.cookies.username;
;
    const user = db.prepare('SELECT id FROM users WHERE username = ?').get(req.cookies.username);
    if (!user) return res.redirect('/auth/login');

    const likePost = db.prepare('SELECT * FROM likes WHERE user_id = ? AND post_id = ?').get(user.id, req.params.postId);
    if (likePost) {
        db.prepare('DELETE FROM likes WHERE user_id = ? AND post_id = ?').run(user.id, req.params.postId);
    } else {
        db.prepare('INSERT INTO likes (user_id, post_id) VALUES (?, ?)').run(user.id, req.params.postId);
    }

    res.redirect('/post/feed');
}

const doILike =  (req, res) => {
    const username = req.cookies.username;

    const user = db.prepare('SELECT id FROM users WHERE username = ?').get(req.cookies.username);
    if (!user) return res.redirect('/auth/login');

    const likePost = db.prepare('SELECT * FROM likes WHERE user_id = ? AND post_id = ?').get(user.id, req.params.postId);
    if (likePost) {
        res.json({ liked: true });
    } else {
        res.json({ liked: false });
    }
}

export { countLikes, switchLike, doILike };