import {useState} from 'react';
import {Button,Card} from '@heroui/react';
import {AppModal} from '../components/ui/AppModal';
import {Link,useParams} from 'react-router';
import {Icon} from '../components/ui/Icon';
import {BrandLogo,BrandBolt} from '../components/ui/BrandLogo';
import {accountManager} from '../config/account';

function OfferArt({index=0,className=''}){return <span aria-hidden="true" className={'offer-3d-icon '+className}><Icon name={['package','gift','file-import','chart-bar','truck','layout-grid'][index]||'package'}/></span>}

const offers=[
  {id:'100-products',title:'100% بروفت',icon:'package',description:'استثمر 1,500 دولار، واشتغل برأس مال إجمالي 6,000 دولار بدعم تمويل المخزون والإعلانات من كود هيرو.'},
  {id:'hala-partner',title:'COD HERO Partner',icon:'users',description:'منتجات، براند، دعم تسويقي وتشغيل في السعودية. ركّز على البيع وتكبير شغلك.'},
];
const benefits=[
  ['package','منتجات وأسعار جملة','منتجات بأسعار جملة مميزة، ومساعدة في اختيار المنتجات المناسبة.'],
  ['gift','براند تشتغل عليه','نوفر لك White Label Brand تقدر تشتغل وتسوق عليه.'],
  ['file-import','مواد تسويقية جاهزة','دعم بكريتفات إعلانية، لاندينج بيجز، فيديوهات ومواد تسويقية للمنتجات.'],
  ['chart-bar','دعم حملاتك الإعلانية','مساعدة في الإعلانات الممولة على TikTok وSnapchat وMeta، وتحسين نتائج الحملات.'],
  ['truck','التشغيل في السعودية','نتولى التخزين وتأكيد الطلبات والشحن والتوصيل في السعودية.'],
  ['layout-grid','متابعة شغلك من مكان واحد','سيستم تتابع منه طلباتك ومبيعاتك.'],
];
const rates=[['الشحن','3 دولار','حتى 5 كيلو'],['الطلب الموصّل','2 دولار','لكل طلب موصّل'],['المرتجع','مجانًا','دون رسوم إرجاع'],['الكول سنتر','1.5 دولار','لكل طلب مرفوع'],['رسوم التحصيل COD','15%','من قيمة الطلب المسلّم']];

function PartnerApplication({children,programName='COD HERO Partner'}){
  const [open,setOpen]=useState(false);const [sent,setSent]=useState(false);const [values,setValues]=useState({name:'',orders:'',experience:''});const [errors,setErrors]=useState({});
  const close=()=>{setOpen(false);setValues({name:'',orders:'',experience:''});setErrors({})};
  const update=(key,value)=>{setValues(current=>({...current,[key]:value}));setErrors(current=>({...current,[key]:null}))};
  function submit(event){event.preventDefault();const next={};const count=values.orders.replace(/[٠-٩]/g,digit=>'٠١٢٣٤٥٦٧٨٩'.indexOf(digit));if(values.name.trim().split(/\s+/).length<2)next.name='اكتب اسمك بالكامل.';if(!/^\d{1,7}$/.test(count))next.orders='أدخل متوسط الطلبات كعدد صحيح، ويمكن إدخال صفر.';if(values.experience.trim().length<20)next.experience='اكتب تفاصيل خبرتك في 20 حرفًا على الأقل.';setErrors(next);if(Object.keys(next).length){requestAnimationFrame(()=>document.querySelector('#partner-application [aria-invalid="true"]')?.focus());return}setSent(true)}
  return <>{children(()=>{setValues({name:'',orders:'',experience:''});setErrors({});setSent(false);setOpen(true)})}<AppModal open={open} setOpen={value=>{if(!value)close()}} title={'التقديم لبرنامج '+programName} footer={sent?<Button onPress={close}>إغلاق</Button>:<><Button variant="secondary" onPress={close}>إلغاء</Button><Button type="submit" form="partner-application">حفظ معاينة الطلب</Button></>}>
  {sent?<div className="partner-application-success" role="status"><Icon name="circle-check"/><h3>تم حفظ معاينة طلبك</h3><p>لم يُرسل الطلب لفريق كود هيرو. ربط التقديم بالنظام الفعلي غير متاح حاليًا.</p><a href={'https://wa.me/'+accountManager.whatsappNumber} target="_blank" rel="noopener noreferrer">تواصل مع فريق كود هيرو</a></div>:<form id="partner-application" className="partner-application" onSubmit={submit} noValidate><p>عرّفنا بنفسك وبشغلك عشان نعرف البرنامج مناسب لك إزاي.</p><div className="draft-form-field"><label htmlFor="partner-name">الاسم بالكامل *</label><input id="partner-name" autoComplete="name" maxLength={120} value={values.name} onChange={e=>update('name',e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name?'partner-name-error':undefined}/>{errors.name?<span id="partner-name-error" className="draft-field-error" role="alert">{errors.name}</span>:null}</div><div className="draft-form-field"><label htmlFor="partner-orders">متوسط عدد الطلبات اليومي *</label><input id="partner-orders" inputMode="numeric" maxLength={7} value={values.orders} onChange={e=>update('orders',e.target.value)} placeholder="مثال: 20" aria-invalid={!!errors.orders} aria-describedby={errors.orders?'partner-orders-error':undefined}/>{errors.orders?<span id="partner-orders-error" className="draft-field-error" role="alert">{errors.orders}</span>:null}</div><div className="draft-form-field"><label htmlFor="partner-experience">خبرتك بالتفصيل *</label><textarea id="partner-experience" rows={5} maxLength={3000} value={values.experience} onChange={e=>update('experience',e.target.value)} placeholder="احكي لنا عن خبرتك في التجارة الإلكترونية، الأسواق اللي اشتغلت فيها والمنصات الإعلانية اللي استخدمتها. ولو لسه بتبدأ، قول لنا." aria-invalid={!!errors.experience} aria-describedby={errors.experience?'partner-experience-error':undefined}/>{errors.experience?<span id="partner-experience-error" className="draft-field-error" role="alert">{errors.experience}</span>:null}</div><p className="offer-link-note">معاينة محلية فقط؛ البيانات لا تُرسل ولا تُحفظ بعد إغلاق النموذج.</p></form>}</AppModal></>;
}

function PartnerDetails(){return <PartnerApplication>{openApplication=><>
  <div className="cod-offer-banner"><div><BrandLogo/><h2>COD HERO Partner</h2><p>شراكة تدعم تجارتك. لكل تاجر بطل.</p></div><BrandBolt/></div>
  <div className="partner-top-apply"><span>ابدأ شراكتك مع كود هيرو وركّز على البيع.</span><Button onPress={openApplication}>التقديم لبرنامج COD HERO Partner<Icon name="chevron-left"/></Button></div>
  <Card className="offer-intro"><span className="offer-eyebrow">برنامج الشراكة من كود هيرو</span><h2 dir="ltr">COD HERO Partner</h2><p>نساعدك تشتغل في السوق السعودي وتكبر شغلك بأقل مخاطرة ممكنة، ونوفر لك المنتجات والتسويق والتشغيل.</p><div className="offer-highlights"><div><strong><bdi>60%</bdi></strong><span>من أرباح المنتجات ليك</span></div><div><strong>1 ريال</strong><span>بونص على كل طلب مؤكّد</span></div></div></Card>
  <section aria-labelledby="partner-benefits"><h2 id="partner-benefits" className="offer-section-title">إيه اللي هتاخده معانا؟</h2><div className="offer-benefits">{benefits.map(([icon,title,body],index)=><Card className="offer-benefit" key={title}><OfferArt index={index}/><div><h3>{title}</h3><p>{body}</p></div></Card>)}</div></section>
  <Card className="offer-prices"><header><Icon name="wallet"/><div><h2>أسعار خاصة لشركاء كود هيرو</h2><p>أسعار الخدمات ضمن برنامج COD HERO Partner.</p></div></header><dl>{rates.map(([service,price,unit])=><div key={service}><dt>{service}<small>{unit}</small></dt><dd>{price}</dd></div>)}</dl></Card>
  <Card className="offer-start"><div><h2>جاهز تكبّر شغلك مع كود هيرو؟</h2><p>إحنا نوفر لك المنتجات والبراند والدعم التسويقي والتشغيل، وإنت تركز على البيع.</p><p className="offer-link-note">املأ نموذج التقديم، وبعد التسجيل تواصل مع فريق كود هيرو لبدء البرنامج.</p></div><Button onPress={openApplication}>التقديم لبرنامج COD HERO Partner<Icon name="chevron-left"/></Button></Card>
</>}</PartnerApplication>}


function ProfitDetails(){return <PartnerApplication programName="100% PROFIT">{openApplication=><>
  <div className="cod-offer-banner"><div><BrandLogo/><h2>100% PROFIT</h2><p>تمويل للمخزون والإعلانات في السوق الخليجي.</p></div><BrandBolt/></div>
  <div className="partner-top-apply"><span>برنامج التمويل من كود هيرو</span><Button onPress={openApplication}>التقديم لبرنامج <bdi dir="ltr">100% PROFIT</bdi><Icon name="chevron-left"/></Button></div>
  <Card className="profit-intro"><div><span className="offer-eyebrow">تمويل للمخزون والإعلانات في السوق الخليجي</span><h2><bdi dir="ltr">100% PROFIT</bdi></h2><p>استثمر <bdi dir="ltr">1,500</bdi> دولار وكود هيرو تساعدك تشتغل برأس مال إجمالي <bdi dir="ltr">6,000</bdi> دولار في السوق الخليجي.</p></div><div className="profit-capital"><span>إجمالي رأس المال</span><strong><bdi dir="ltr">6,000</bdi> <small>دولار</small></strong><span>استثمارك + تمويل كود هيرو</span></div></Card>
  <section aria-labelledby="profit-funding-title"><h2 id="profit-funding-title" className="offer-section-title">إزاي البرنامج بيشتغل؟</h2><div className="profit-funding">{[{title:'استثمارك في المخزون',amount:'1,500',body:'إنت بتدفع 1,500 دولار للمخزون.',art:0},{title:'تمويل كود هيرو للمخزون',amount:'1,500',body:'كود هيرو بتضيفلك 1,500 دولار تمويل للمخزون.',art:1},{title:'تمويل كود هيرو للإعلانات',amount:'3,000',body:'كود هيرو بتوفرلك 3,000 دولار تمويل للإعلانات.',art:3}].map(item=><Card className="profit-funding-card" key={item.title}><OfferArt index={item.art}/><h3>{item.title}</h3><strong><bdi dir="ltr">{item.amount}</bdi> <small>دولار</small></strong><p>{item.body}</p></Card>)}</div><p className="profit-funding-total"><Icon name="plus"/><span>كود هيرو بتمولك بـ <strong><bdi dir="ltr">4,500</bdi> دولار إضافية</strong> فوق استثمارك.</span></p></section>
  <Card className="profit-settlement"><header><span className="offer-icon"><Icon name="wallet"/></span><h2>التمويل والتسوية</h2></header><ul>{['التمويل الإعلاني بيتقدم ليك عشان تبدأ تبيع.','بيتم تسوية تكلفة الإعلانات من المبيعات اللي تم تحصيلها.','تمويل المخزون بيتسوى حسب شروط الاتفاق.','بتقدر تتابع مبيعاتك وتكاليفك وصافي أرباحك من خلال تقارير واضحة.'].map(text=><li key={text}><Icon name="circle-check"/><span>{text}</span></li>)}</ul></Card>
  <Card className="offer-prices profit-conditions"><header><Icon name="file-import"/><div><h2>شروط البرنامج</h2><p>راجع الشروط قبل التقديم.</p></div></header><dl>{[['الحد الأدنى للاستثمار','1,500 دولار'],['مدة البرنامج','3 شهور'],['الفئة المستهدفة','المسوقون المصريون في السوق الخليجي'],['القبول','متاح لـ 10 مسوقين فقط بعد القبول'],['أقصى مدة تخزين بدون طلبات','14 يوم']].map(([label,value])=><div key={label}><dt>{label}</dt><dd dir="auto">{value}</dd></div>)}</dl></Card>
  <Card className="offer-start"><div><h2>ضاعف إمكانياتك واستثمر أقل مع دعم كود هيرو</h2><p><bdi dir="ltr">100% PROFIT</bdi> — برنامج التمويل للمسوقين المصريين في السوق الخليجي.</p></div><Button onPress={openApplication}>التقديم لبرنامج <bdi dir="ltr">100% PROFIT</bdi><Icon name="chevron-left"/></Button></Card>
</>}</PartnerApplication>}

export default function OffersPage(){
  const {offerId}=useParams();const offer=offers.find(item=>item.id===offerId);
  if(offerId)return <div className={'offers-page '+(offer?'partner-detail-page':'')}><Link className="offer-back" to="/offers"><Icon name="chevron-right"/>كل عروض كود هيرو</Link>{!offer?<Card className="offer-unavailable"><Icon name="info"/><h2>العرض غير موجود</h2><p>ارجع لقائمة العروض للاطلاع على العروض المتاحة.</p></Card>:offerId==='hala-partner'?<PartnerDetails/>:<ProfitDetails/>}</div>;
  return <div className="offers-page"><p className="page-description">اكتشف عروض وبرامج كود هيرو، واختار المناسب لشغلك.</p><div className="offers-grid">{offers.map(offer=><Card className="offer-card" key={offer.id}><OfferArt index={offer.id==='hala-partner'?1:0}/><span className="offer-eyebrow">{offer.id==='hala-partner'?'برنامج شراكة':'عرض كود هيرو'}</span><h2 dir="auto">{offer.title}</h2><p>{offer.description}</p>{offer.id==='hala-partner'?<div className="offer-card-points"><span><bdi>60%</bdi> من أرباح المنتجات</span><span>1 ريال لكل طلب مؤكّد</span></div>:null}<Link className="button button--secondary offer-details-link" to={'/offers/'+offer.id} aria-label={'تفاصيل '+offer.title}>عرض التفاصيل<Icon name="chevron-left"/></Link></Card>)}</div></div>;
}
