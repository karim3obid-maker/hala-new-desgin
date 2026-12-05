import {useEffect,useState} from 'react';
import {Link} from 'react-router';
import {Button} from '@heroui/react';
import {Icon} from '../components/ui/Icon';
import {BrandLogo} from '../components/ui/BrandLogo';
import photo from '../assets/brand/cod-hero-packing.jpg';
import countries from '../data/auth-countries.json';

function Field({label,name,type='text',autoComplete,placeholder,wide=false}){
 const [visible,setVisible]=useState(false);const password=type==='password';
 return <div className={'hala-auth-field '+(wide?'auth-wide':'')}><label htmlFor={name}>{label}</label><div className="hala-auth-input"><input id={name} name={name} type={password&&visible?'text':type} autoComplete={autoComplete} placeholder={placeholder} required dir={['email','tel','password'].includes(type)?'ltr':undefined}/>{password&&<Button type="button" isIconOnly variant="ghost" onPress={()=>setVisible(!visible)} aria-label={(visible?'إخفاء ':'إظهار ')+label} aria-pressed={visible}><Icon name={visible?'circle-x':'eye'}/></Button>}</div></div>
}
export default function AuthPage({register=false}){
 const [notice,setNotice]=useState('');
 useEffect(()=>{const previous=document.title;document.title=(register?'إنشاء حساب':'تسجيل الدخول')+' | كود هيرو';window.scrollTo(0,0);return()=>{document.title=previous}},[register]);
 function submit(e){e.preventDefault();const form=e.currentTarget;const data=new FormData(form);if(register&&data.get('password')!==data.get('confirmation')){const field=form.elements.confirmation;field.setCustomValidity('تأكيد كلمة المرور غير مطابق.');field.reportValidity();return}form.reset();setNotice(register?'هذه معاينة للتصميم. لم يتم إنشاء حساب أو إرسال بياناتك.':'هذه معاينة للتصميم. لم يتم تسجيل الدخول أو إرسال بياناتك.');}
 return <div className="hala-auth" dir="rtl"><header className="hala-auth-header"><Link to="/home" aria-label="العودة لرئيسية كود هيرو"><span className="home-logo"><BrandLogo/></span></Link><Link className="auth-back" to="/home">العودة للرئيسية <Icon name="chevron-left"/></Link></header>
 <main className={'hala-auth-main '+(register?'is-register':'')}><section className="hala-auth-form-panel" aria-labelledby="auth-page-title"><div className="hala-auth-tabs"><Link to="/auth/login" aria-current={!register?'page':undefined}>تسجيل الدخول</Link><Link to="/auth/register" aria-current={register?'page':undefined}>إنشاء حساب</Link></div><h1 id="auth-page-title">{register?'ابدأ رحلتك مع كود هيرو.':'كل تجارتك، في مكانك.'}</h1><p className="auth-intro">{register?'أنشئ حسابك وابدأ تنظيم تشغيل تجارتك مع كود هيرو.':'سجّل دخولك وتابع طلباتك وشحناتك ومستحقاتك.'}</p>
 <form onSubmit={submit} onInput={e=>{setNotice('');if(e.currentTarget.elements.confirmation)e.currentTarget.elements.confirmation.setCustomValidity('')}} className={'hala-auth-form '+(register?'auth-form-grid':'')}>
 {register&&<Field name="fullname" label="الاسم الكامل" autoComplete="name" placeholder="اكتب اسمك الكامل"/>}
 <Field name="email" label="البريد الإلكتروني" type="email" autoComplete="username" placeholder="you@example.com"/>
 {register&&<><Field name="phone" label="رقم الهاتف" type="tel" autoComplete="tel" placeholder="+966 5X XXX XXXX"/><div className="hala-auth-field"><label htmlFor="country">الدولة</label><select id="country" name="country" autoComplete="country-name" required defaultValue=""><option value="" disabled>اختر الدولة</option>{countries.map(c=><option key={c} value={c}>{c}</option>)}</select></div><Field name="business" label="اسم النشاط التجاري" autoComplete="organization" placeholder="اسم متجرك أو البراند" wide/></>}
 <Field name="password" label="كلمة المرور" type="password" autoComplete={register?'new-password':'current-password'} placeholder="••••••••"/>
 {register&&<Field name="confirmation" label="تأكيد كلمة المرور" type="password" autoComplete="new-password" placeholder="••••••••"/>}
 {!register&&<button type="button" className="auth-forgot" onClick={()=>setNotice("استعادة كلمة المرور غير متاحة في المعاينة. تواصل مع مدير حسابك للمساعدة.")}>نسيت كلمة المرور؟</button>}
 <div className="auth-wide"><Button type="submit" className="home-cta auth-submit">{register?'إنشاء حساب جديد':'تسجيل الدخول'}<Icon name="chevron-left"/></Button>{notice&&<p className="auth-notice" role="status">{notice}</p>}<p className="auth-preview-note">معاينة التصميم — بياناتك لا تُرسل ولا تُحفظ.</p></div></form>
 <p className="auth-switch">{register?'لديك حساب بالفعل؟':'جديد مع كود هيرو؟'} <Link to={register?'/auth/login':'/auth/register'}>{register?'سجّل دخولك':'أنشئ حساب جديد'}</Link></p></section>
 <aside className="hala-auth-story"><img src={photo} alt="صورة توضيحية لتجهيز طلبات التجارة الإلكترونية"/><div className="auth-story-content"><h2>أنت تكبّر تجارتك.<br/>{" "}وكود هيرو تهتم بالتفاصيل.</h2><p>من التوريد والتخزين إلى الشحن والتحصيل.<br/>رحلة طلبك كلها في مكان واحد.</p><span className="auth-story-badge"><Icon name="package"/> تشغيل تجارتك مع كود هيرو</span><div className="auth-story-points"><span><Icon name="circle-check"/> طلبات أوضح</span><span><Icon name="circle-check"/> تشغيل أسهل</span><span><Icon name="circle-check"/> متابعة أفضل</span></div><small>صورة توضيحية للتشغيل</small></div></aside></main><footer className="hala-auth-footer">© 2026 كود هيرو. جميع الحقوق محفوظة.</footer></div>
}
