import jwt from 'jsonwebtoken'

const adminAuth = async (req, res, next) => {
    try {
        let token = req.headers.token || req.headers['authorization'];
        
        if (token && token.startsWith('Bearer ')) {
            token = token.slice(7);
        }
        
        if(!token){
            console.log('No token provided'); // Debug log
            return res.status(401).json({
                success: false,
                message: 'Not Authorised, LOGIN AGAIN!'
            });
        }

        // TEMPORARY DEBUGGING: Log the secret.
        // IMPORTANT: REMOVE THIS LOG IN PRODUCTION AND AFTER DEBUGGING.
        console.log('JWT_SECRET used for verification in adminAuth:', process.env.JWT_SECRET);

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        console.log('Decoded Token:', decodedToken); // Debug log
        
        if(!decodedToken || !decodedToken.email || decodedToken.email !== process.env.ADMIN_EMAIL || decodedToken.role !== 'admin'){
            console.log('Token validation failed'); // Debug log
            return res.status(401).json({
                success: false,
                message: 'Not Authorised, LOGIN AGAIN!'
            });
        }

        req.admin = decodedToken;
        console.log('Auth successful, proceeding to next middleware'); // Debug log
        return next();

    } catch(error) {
        console.error('Auth error:', error);
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
}

export default adminAuth;