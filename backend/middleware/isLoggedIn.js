export default function isLoggedIn(req, res, next) {
    if(req.session.userId) {
        return next();
    }
    else{
        return res.status(401).json({
            message: "Log in to continue"
        });
    }
}