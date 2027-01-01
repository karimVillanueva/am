'use client';
import { useState } from 'react';
import { ArrowRight, ShieldCheck, CircleCheck } from './icons';
export default function ContactPreview() {
 const [showInfo,setShowInfo] = useState(false);
 return <div className="contact-panel">
   <div className="form-head"><span className="tiny-eyebrow">HABLEMOS DE TU PROYECTO</span><h3>Cuéntame qué estás buscando.</h3><p>Una buena decisión comienza con una buena conversación.</p></div>
   <form onSubmit={e=>{e.preventDefault();setShowInfo(true)}}>
    <div className="form-two"><label>Nombre<input type="text" placeholder="Tu nombre" disabled /></label><label>Teléfono<input type="tel" placeholder="10 dígitos" disabled /></label></div>
    <label>¿Qué te interesa?<select disabled defaultValue=""><option value="">Selecciona una opción</option><option>Terrenos</option><option>Casa o departamento</option><option>Inversión inmobiliaria</option></select></label>
    <label>Mensaje<textarea placeholder="Cuéntame un poco sobre tu búsqueda" rows={3} disabled /></label>
    <label className="consent"><input type="checkbox" disabled/><span>He leído el <a href="/privacidad">aviso de privacidad</a> y entiendo el tratamiento de mis datos.</span></label>
    <button className="form-submit" type="submit">Ver estado del formulario <ArrowRight size={18}/></button>
    {showInfo && <div className="inline-status" role="status"><CircleCheck size={18}/> Esta es una vista previa. No se transmitió ni almacenó información. El envío se habilitará al conectar un servicio seguro.</div>}
   </form>
   <div className="form-foot"><ShieldCheck size={17}/><span>Modo demostración: campos deshabilitados. Sin captura ni almacenamiento de datos personales.</span></div>
 </div>
}
