import jwt from 'jsonwebtoken';
export function auth(req,res,next){
 const header=req.headers.authorization||'';
 try { const token=header.startsWith('Bearer ')?header.slice(7):''; if(!token) throw new Error('Missing token'); req.user=jwt.verify(token,process.env.JWT_SECRET); next(); }
 catch { res.status(401).json({message:'Please sign in to continue.'}); }
}
