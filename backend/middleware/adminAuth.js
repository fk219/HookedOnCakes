import jwt from 'jsonwebtoken'

const adminAuth = async (req, res, next) => {
    try {
        let token = req.headers.token || req.headers['authorization'];
        if (token && token.startsWith('Bearer ')) {
            token = token.slice(7);
        }
        if(!token){
            return res.status(401).json({
                success: false,
                message: 'Not Authorised, LOGIN AGAIN!'
            });
        }
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        if(!decodedToken || !decodedToken.email || decodedToken.email !== process.env.ADMIN_EMAIL || decodedToken.role !== 'admin'){
            return res.status(401).json({
                success: false,
                message: 'Not Authorised, LOGIN AGAIN!'
            });
        }
        req.admin = decodedToken;
        return next();
    } catch(error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
}

export default adminAuth;
