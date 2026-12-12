import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const db = new PrismaClient();
const passwordHash = await bcrypt.hash('library123', 10);
await db.user.upsert({where:{email:'admin@campus.test'},update:{},create:{name:'Library Admin',email:'admin@campus.test',passwordHash}});
const fiction = await db.category.upsert({where:{name:'Fiction'},update:{},create:{name:'Fiction'}});
const science = await db.category.upsert({where:{name:'Science'},update:{},create:{name:'Science'}});
const samples = [
 {title:'The Little Prince',author:'Antoine de Saint-Exupéry',isbn:'9780156012195',totalCopies:4,available:4,categoryId:fiction.id,description:'A short philosophical tale.'},
 {title:'Clean Code',author:'Robert C. Martin',isbn:'9780132350884',totalCopies:3,available:3,categoryId:science.id,description:'A practical guide to readable software.'},
 {title:'The Hobbit',author:'J. R. R. Tolkien',isbn:'9780547928227',totalCopies:2,available:2,categoryId:fiction.id,description:'A fantasy adventure.'}
];
for (const b of samples) await db.book.upsert({where:{isbn:b.isbn},update:{},create:b});
await db.member.upsert({where:{email:'student@campus.test'},update:{},create:{name:'Alex Student',email:'student@campus.test',phone:'+380 00 000 00 00'}});
console.log('Seed data ready. Login: admin@campus.test / library123');
await db.$disconnect();
