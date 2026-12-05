import {useRef,useState} from 'react';
import {Button,Card} from '@heroui/react';
import {Link,useNavigate,useOutletContext} from 'react-router';
import {Icon} from '../components/ui/Icon';
import LandPagesTable from '../components/land/LandPagesTable';
import {AppModal} from '../components/ui/AppModal';
import {BlobImage,Field,LandNotice,Toggle} from '../components/land/LandFields';
import {useLandData} from '../components/land/useLandData';
import {useLandExit} from '../components/land/useLandExit';
import {halaLandService} from '../services/halaLand';
import {validateStore} from '../services/halaLandValidation';
import {products} from '../data/products';

export function LandLoadState({error,retry}){return <Card className="land-card land-empty" role={error?'alert':'status'}><Icon name={error?'warning':'clock'}/><h2>{error?'تعذّر فتح كود هيرو لاند':'جارٍ تحميل كود هيرو لاند…'}</h2>{error?<><p>{error}</p><Button variant="secondary" onPress={retry}>إعادة المحاولة</Button></>:null}</Card>}

function StoreSettings({initial,onSaved}){
  const [store,setStore]=useState(initial),[errors,setErrors]=useState({}),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[dirty,setDirty]=useState(false),[saving,setSaving]=useState(false),[saved,setSaved]=useState(false),[failed,setFailed]=useState(false);const lock=useRef(false);const navigate=useNavigate();const {destination,setDestination}=useLandExit(dirty,busy);
  const update=(key,value)=>{setStore(current=>({...current,[key]:value}));setMessage('');setDirty(true);setSaved(false);setFailed(false);setErrors(current=>({...current,[key]:undefined,...(['cod','paymob'].includes(key)?{payment:undefined}:{})}))};
  async function save(event){event.preventDefault();if(lock.current)return;const errors=validateStore(store);setErrors(errors);setMessage('');setSaved(false);setFailed(false);if(Object.keys(errors).length){setFailed(true);setMessage('راجع الحقول الموضحة قبل الحفظ.');return}lock.current=true;setBusy(true);setSaving(true);try{const saved=await halaLandService.saveStore(store);setStore(saved);onSaved(saved);setDirty(false);setSaved(true);setMessage('تم حفظ إعدادات المتجر على هذا المتصفح.')}catch(error){setSaved(false);setFailed(true);setMessage(error.message)}finally{lock.current=false;setBusy(false);setSaving(false)}}
  async function logo(event){const files=Array.from(event.target.files||[]);event.target.value='';if(!files.length||lock.current)return;lock.current=true;setBusy(true);try{const [asset]=await halaLandService.prepareImages(files);update('logo',asset)}catch(error){setSaved(false);setFailed(true);setMessage(error.message)}finally{lock.current=false;setBusy(false);setSaving(false)}}
  const field=(key,label,props={})=><Field key={key} label={label} value={store[key]} onChange={value=>update(key,value)} error={errors[key]} {...props}/>;
  return <form className="land-settings" onSubmit={save} noValidate>
    <fieldset disabled={busy} className="land-settings-body">
      <Card className="land-card"><header className="land-section-title"><Icon name="building-store"/><div><h2>هوية المتجر</h2><p>بيانات مشتركة تظهر على صفحاتك.</p></div></header>
        <div className="land-logo-row"><span className="land-logo-preview">{store.logo?<BlobImage asset={store.logo} alt="شعار المتجر"/>:<Icon name="building-store"/>}</span><div><label className="land-upload-button">{store.logo?'تغيير الشعار':'رفع شعار المتجر'}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={logo} aria-label="رفع شعار المتجر"/></label><small>PNG أو JPEG أو WebP · حتى 5 ميجابايت</small></div>{store.logo?<Button size="sm" variant="ghost" onPress={()=>update('logo',null)}>إزالة</Button>:null}</div>
        <div className="land-grid">{field('name','اسم المتجر',{maxLength:80})}{field('slug','معرّف رابط المتجر',{dir:'ltr',placeholder:'my-store',maxLength:64})}</div><p className="land-help">معرّف المتجر جزء من رابط الصفحات المستقبلي تحت نطاق كود هيرو؛ النشر العام غير متاح بعد.</p>
      </Card>
      <Card className="land-card"><header className="land-section-title"><Icon name="wallet"/><div><h2>طرق الدفع</h2><p>اختر الطرق المتاحة لعملائك.</p></div></header><Toggle label="الدفع عند الاستلام · COD" description="يمكن تجربة الطلب داخل لوحة كود هيرو محليًا." checked={store.cod} onChange={value=>update('cod',value)}/><Toggle label="Paymob" description="اتصال مركزي تديره كود هيرو · يتطلب ربط النظام لتفعيل التحصيل." checked={store.paymob} onChange={value=>update('paymob',value)}/>{errors.payment?<p className="land-error" role="alert">{errors.payment}</p>:null}</Card>
      <Card className="land-card"><header className="land-section-title"><Icon name="chart-bar"/><div><h2>بكسلات التتبع</h2><p>احفظ المعرّفات لتجهيز الربط.</p></div></header><Toggle label="Meta Pixel" checked={store.metaEnabled} onChange={value=>update('metaEnabled',value)}/>{store.metaEnabled?field('metaPixel','معرّف Meta Pixel',{dir:'ltr',inputMode:'numeric',maxLength:30}):null}<Toggle label="TikTok Pixel" checked={store.tiktokEnabled} onChange={value=>update('tiktokEnabled',value)}/>{store.tiktokEnabled?field('tiktokPixel','معرّف TikTok Pixel',{dir:'ltr',maxLength:40}):null}<LandNotice>الإعدادات محفوظة فقط؛ لا تُرسل أحداث تتبع في هذه المرحلة.</LandNotice></Card>
      <Card className="land-card"><header className="land-section-title"><Icon name="whatsapp"/><div><h2>وسائل التواصل</h2><p>روابط متجرك ووسيلة تواصل العملاء.</p></div></header><div className="land-grid">{field('whatsapp','رقم واتساب الدولي',{dir:'ltr',type:'tel',placeholder:'+9665XXXXXXXX',maxLength:16})}{field('instagram','رابط Instagram',{dir:'ltr',type:'url',maxLength:300})}{field('facebook','رابط Facebook',{dir:'ltr',type:'url',maxLength:300})}{field('tiktok','رابط TikTok',{dir:'ltr',type:'url',maxLength:300})}</div></Card>
      <Card className="land-card"><header className="land-section-title"><Icon name="settings"/><div><h2>الإعدادات المتقدمة</h2><p>محتوى المشاركة ورسالة تأكيد الطلب.</p></div></header><p className="land-help">فورم الطلب في صفحة شراء مستقلة لكل اللاندات.</p><div className="land-grid">{field('shareTitle','عنوان المشاركة الافتراضي',{maxLength:100})}{field('shareDescription','وصف المشاركة',{multiline:true,maxLength:300})}{field('successMessage','رسالة نجاح الطلب',{multiline:true,maxLength:300})}</div><Toggle label="إظهار زر واتساب" description="يظهر في صفحات الهبوط عند إضافة رقم صحيح." checked={store.showWhatsapp} onChange={value=>update('showWhatsapp',value)}/><p className="land-help">محتوى المشاركة يُحفظ للنشر العام لاحقًا؛ المعاينة المحلية لا تُنشئ بطاقة مشاركة عامة.</p></Card>
    </fieldset>
    <AppModal className="land-dialog" open={!!destination} setOpen={open=>{if(!open)setDestination(null)}} title="مغادرة الإعدادات؟" footer={<><Button variant="secondary" onPress={()=>setDestination(null)}>متابعة التعديل</Button><Button onPress={()=>navigate(destination)}>مغادرة دون حفظ</Button></>}><p>تعديلات إعدادات المتجر لم تُحفظ بعد.</p></AppModal>
    <div className="land-save-bar"><p className={failed?'land-error':''} role={failed?'alert':'status'} aria-live="polite">{message||'التغييرات تُحفظ على هذا المتصفح عند الضغط على حفظ.'}</p><Button type="submit" isDisabled={busy}>{saving?'جارٍ الحفظ…':busy?'جارٍ تجهيز الشعار…':saved?<><Icon name="circle-check"/>تم الحفظ</>:'حفظ إعدادات المتجر'}</Button></div>
  </form>;
}

export default function HalaLandPage({settings=false}){
  const {data,setData,error,retry}=useLandData();const {notify}=useOutletContext();const navigate=useNavigate();
  const [deleting,setDeleting]=useState(null),[busy,setBusy]=useState(false),[actionError,setActionError]=useState('');const lock=useRef(false);
  async function action(task){if(lock.current)return;lock.current=true;setBusy(true);setActionError('');try{await task()}catch(error){setActionError(error.message)}finally{lock.current=false;setBusy(false)}}
  if(!data)return <LandLoadState error={error} retry={retry}/>;
  const {store,pages}=data;
  return <div className="land-page">
    <header className="land-list-heading"><div className="land-intro"><div>{!settings?<h2>صفحات الهبوط</h2>:null}<p>من صور منتجك إلى صفحة طلب جاهزة للتجربة.</p></div>{!settings?<Button onPress={()=>navigate('/hala-land/pages/new')}><Icon name="plus"/>إنشاء صفحة</Button>:null}</div>
    <nav className={'land-tabs '+(settings?'is-settings':'')} aria-label="كود هيرو لاند"><Link to="/hala-land" aria-current={!settings?'page':undefined}><Icon name="layout-grid"/>صفحات الهبوط <bdi>{pages.length}</bdi></Link><Link to="/hala-land/settings" aria-current={settings?'page':undefined}><Icon name="settings"/>إعدادات المتجر</Link></nav></header><details className="land-local-notice"><summary><Icon name="info"/>حفظ محلي · النشر يتطلب الربط<span>التفاصيل</span></summary><p>المسودات والصور محفوظة على هذا المتصفح فقط، وليست نسخة احتياطية. النشر العام واستقبال الطلبات الفعلية يتطلبان ربط النظام. الطلبات التجريبية تبقى خلال جلسة التطبيق الحالية.</p></details>
    {settings?<StoreSettings initial={store} onSaved={saved=>setData(current=>({...current,store:saved}))}/>:<>
      {Object.keys(validateStore(store)).length?<div className="land-setup-prompt"><span><Icon name="building-store"/>جهّز هوية متجرك وطرق الدفع قبل تجربة الطلبات.</span><Link to="/hala-land/settings">إعداد المتجر<Icon name="chevron-left"/></Link></div>:<div className="land-store-summary"><span className="land-logo-mini">{store.logo?<BlobImage asset={store.logo}/>:<Icon name="building-store"/>}</span><div><strong>{store.name}</strong><small>السعودية · ر.س · {store.cod?'الدفع عند الاستلام':''}{store.cod&&store.paymob?' + ':''}{store.paymob?'Paymob بانتظار الربط':''}</small></div></div>}
      {actionError?<p className="land-error" role="alert">{actionError}</p>:null}
      <LandPagesTable pages={pages} busy={busy} onDelete={setDeleting} onCopy={page=>action(async()=>{const copy=await halaLandService.duplicatePage(page.id,products);setData(current=>({...current,pages:[copy,...current.pages]}));notify('تم حفظ نسخة محلية من الصفحة.');})}/>

    </>}
    <AppModal className="land-dialog" open={!!deleting} setOpen={open=>{if(!open&&!busy)setDeleting(null)}} title={deleting?.length>1?'حذف صفحات الهبوط':'حذف صفحة الهبوط'} footer={<><Button variant="secondary" isDisabled={busy} onPress={()=>setDeleting(null)}>إلغاء</Button><Button className="land-danger" isDisabled={busy} onPress={()=>action(async()=>{await halaLandService.deletePages(deleting.map(page=>page.id));setData(current=>({...current,pages:current.pages.filter(page=>!deleting.some(item=>item.id===page.id))}));setDeleting(null);notify('تم حذف الصفحات المحددة وصورها محليًا.');})}>{busy?'جارٍ الحذف…':deleting?.length>1?'حذف الصفحات':'حذف الصفحة'}</Button></>}><p>{deleting?.length===1?'حذف «'+deleting[0].name+'» وصورها':'حذف '+(deleting?.length||0)+' صفحات وصورها'} من هذا المتصفح؟ لا يمكن التراجع عن الحذف.</p>{actionError?<p className="land-error" role="alert">{actionError}</p>:null}</AppModal>
  </div>;
}
