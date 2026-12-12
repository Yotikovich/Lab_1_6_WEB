export type User={id:number;name:string;email:string};
export type Book={id:number;title:string;author:string;isbn?:string|null;description?:string|null;totalCopies:number;available:number;category?:{name:string}|null};
export type Member={id:number;name:string;email:string;phone?:string|null};
export type Loan={id:number;dueAt:string;status:string;borrowedAt:string;book:Book;member:Member};
