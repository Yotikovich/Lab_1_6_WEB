import {create} from 'zustand';import type {User} from '../types';
type AuthState={user:User|null;token:string|null;setSession:(user:User,token:string)=>void;logout:()=>void};
export const useAuth=create<AuthState>((set)=>({user:null,token:localStorage.getItem('campus-token'),setSession:(user,token)=>{localStorage.setItem('campus-token',token);set({user,token});},logout:()=>{localStorage.removeItem('campus-token');set({user:null,token:null});}}));
