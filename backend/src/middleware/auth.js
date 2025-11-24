const jwt = require('jsonwebtoken');
const { User } = require('../models');

module.exports = async function authMiddleware(req,res,next){
  const auth = req.headers.authorization || '';
  const token = auth.split(' ')[1];
  if(!token) return res.status(401).json({ message: 'No token provided' });
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.userId, organisationId: payload.orgId };
    next();
  }catch(err){
    return res.status(401).json({ message: 'Invalid token' });
  }
};
