import type {ReactNode} from 'react';
export default function Modal({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}){return <div className="shade" onClick={onClose}><section className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><h2>{title}</h2><button className="icon-btn" onClick={onClose}>×</button></div>{children}</section></div>}
