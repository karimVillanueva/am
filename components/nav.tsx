'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from './icons';
export default function Nav({ brokerName }: { brokerName: string }) {
 const [open,setOpen] = useState(false);
 return <header className="site-header"><div className="container nav-wrap">
   <Link href="/" className="identity" aria-label="Ir al inicio"><span className="brand-original"><img src="/am-logo-original.png" alt="Monograma AM de Adrián Martínez" /></span><span className="identity-label"><strong>{brokerName}</strong><small>ASESORÍA INMOBILIARIA</small></span></Link>
   <nav className={open?'nav-links open':'nav-links'} aria-label="Navegación principal">
     <Link href="/#inicio" onClick={()=>setOpen(false)}>Inicio</Link><Link href="/#propuesta" onClick={()=>setOpen(false)}>Mi enfoque</Link><Link href="/#propiedades" onClick={()=>setOpen(false)}>Propiedades</Link><Link href="/#proceso" onClick={()=>setOpen(false)}>Cómo trabajamos</Link>
     <Link className="nav-mobile-cta" href="/#contacto" onClick={()=>setOpen(false)}>Hablemos <ArrowUpRight size={15}/></Link>
   </nav>
   <Link href="/#contacto" className="nav-cta">Solicitar asesoría <ArrowUpRight size={16}/></Link>
   <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={open?'Cerrar menú':'Abrir menú'}>{open?<X size={23}/>:<Menu size={23}/>}</button>
 </div></header>
}
