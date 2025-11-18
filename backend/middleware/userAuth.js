import jwt from 'jsonwebtoken'

const userAuth = async (req, res, next) => {
  try{
    let token = req.headers['authorization'] || req.headers.token
    if(token && token.startsWith('Bearer ')) token = token.slice(7)
    if(!token) return res.status(401).json({ success: false, message: 'Login required' })
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if(!decoded || !decoded.id) return res.status(401).json({ success: false, message: 'Invalid token' })
    req.userId = decoded.id
    return next()
  }catch(err){
    return res.status(401).json({ success: false, message: 'Invalid or expired token' })
  }
}

export default userAuth
