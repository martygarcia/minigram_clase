const isAuth = (req, res, next) => {
    const user = req.cookies.username;
    if (user) {
        next()
    } else {
        res.redirect('/auth/login');
    }
}

const addUserToLocals = (req, res, next) => {
    const user = req.cookies.username; 
    if (user) {
        res.locals.user = user;
    }
    next();
}

export {isAuth, addUserToLocals};