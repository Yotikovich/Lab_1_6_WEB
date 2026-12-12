import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {db,asyncHandler,publicUser} from '../lib/index.js';
export const register=asyncHandler(async(req,res)=>{
 const {name,email,password}=req.body||{};
 if(!name||!email||!password||password.length<6) return res.status(400).json({message:'Name, email and a password of at least 6 characters are required.'});
 const exists=await db.user.findUnique({where:{email}}); if(exists) return res.status(409).json({message:'Email is already registered.'});
 const user=await db.user.create({data:{name,email,passwordHash:await bcrypt.hash(password,10)}});
 const token=jwt.sign({id:user.id,email:user.email},process.env.JWT_SECRET,{expiresIn:'2h'});
 res.status(201).json({user:publicUser(user),token});
});
export const login=asyncHandler(async(req,res)=>{
 const {email,password}=req.body||{}; const user=await db.user.findUnique({where:{email}});
 if(!user||!await bcrypt.compare(password||'',user.passwordHash)) return res.status(401).json({message:'Invalid email or password.'});
 const token=jwt.sign({id:user.id,email:user.email},process.env.JWT_SECRET,{expiresIn:'2h'});
 res.json({user:publicUser(user),token});
});
export const me=asyncHandler(async(req,res)=>{const user=await db.user.findUnique({where:{id:req.user.id}});res.json({user:publicUser(user)});});
