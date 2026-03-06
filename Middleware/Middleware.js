const jwt = require('jsonwebtoken');

const middleware = (req, res, next) => {
    const authorization = req.headers.authorization
    if(!authorization)return res.status(401).json({ error: 'Token not found' });
    const token = req.headers.authorization.split(' ')[1];
    if(!token) return res.status(401).json({Error: 'unauthorized'});

    try{
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);

        req.jwtPayload = decoded
        next();
    }catch (err) {
        res.status(401).json({
            error: 'Invalid token'
        });
    }
}

const generateToken = (userData) => {
    return jwt.sign(userData, process.env.TOKEN_SECRET);
}

module.exports = {middleware, generateToken}