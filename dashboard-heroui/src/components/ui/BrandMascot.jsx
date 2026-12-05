import {useEffect,useRef,useState} from 'react';
import parcel from '../../assets/mascot/cod-hero-parcel-happy.png';
import laptop from '../../assets/mascot/cod-hero-laptop.png';
import {BrandBolt} from './BrandLogo';

export function BrandMascot({compact=false}){
 const root=useRef(null);const [paused,setPaused]=useState(false);const [active,setActive]=useState(false);const [reduced,setReduced]=useState(false);const [optIn,setOptIn]=useState(false);
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setReduced(media.matches);sync();media.addEventListener('change',sync);let inView=false;const visibility=()=>setActive(inView&&!document.hidden);const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;visibility()},{threshold:.15});observer.observe(root.current);document.addEventListener('visibilitychange',visibility);return()=>{observer.disconnect();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',visibility)}},[]);
 function tilt(e){if(reduced||paused||compact||e.pointerType==='touch')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mascot-y',`${((e.clientX-r.left)/r.width-.5)*12}deg`);e.currentTarget.style.setProperty('--mascot-x',`${(.5-(e.clientY-r.top)/r.height)*8}deg`)}
 function reset(){root.current?.style.setProperty('--mascot-x','0deg');root.current?.style.setProperty('--mascot-y','0deg')}
 return <figure ref={root} className={'brand-mascot '+(compact?'brand-mascot--compact':'brand-mascot--hero')} data-motion-opt-in={optIn} data-moving={!compact&&active&&!paused&&(!reduced||optIn)} onPointerMove={tilt} onPointerLeave={reset}>
 {!compact&&<span className="brand-mascot-energy" aria-hidden="true"><BrandBolt/></span>}
 <div className="brand-mascot-depth"><div className="brand-mascot-character"><img src={compact?laptop:parcel} alt={compact?'شخصية كود هيرو ثلاثية الأبعاد تتابع الطلبات على لابتوب':'شخصية كود هيرو ثلاثية الأبعاد تضحك وتحمل طردًا وترفع إبهامها'} width={compact?900:812} height={compact?600:1000} loading={compact?'lazy':'eager'} fetchPriority={compact?'auto':'high'}/></div></div>
 {!compact&&<figcaption className="brand-mascot-caption"><span>بطل تجارتك، جاهز.</span><button type="button" onClick={()=>{reset();if(reduced&&!optIn){setOptIn(true);setPaused(false)}else setPaused(v=>!v)}}>{(reduced&&!optIn)||paused?'تشغيل الحركة':'إيقاف الحركة'}</button></figcaption>}
 </figure>
}
