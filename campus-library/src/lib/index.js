import { PrismaClient } from '@prisma/client';
export const db = new PrismaClient();
export const asyncHandler = fn => (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next);
export const publicUser = user => ({id:user.id,name:user.name,email:user.email});
