import LandStoreFooter from '../components/land/LandStoreFooter';
import LandStackedStory from '../components/land/LandStackedStory';
import paymentMethodsImage from '../assets/land-payment-methods.png';
import {halaLandPolicies} from '../config/halaLandPolicies';
import {useEffect,useRef,useState} from 'react';
import {Button,Card} from '@heroui/react';
import {Link,useNavigate,useParams,useSearchParams} from 'react-router';
import {Icon} from '../components/ui/Icon';
import {BlobImage,Field,LandNotice} from '../components/land/LandFields';
import {LandTemplateHeader,LandSalesGallery,LandProductIntro,LandTrustStrip,LandTrustSections} from '../components/land/LandSalesTemplate';
import LandStickyPurchaseBar from '../components/land/LandStickyPurchaseBar';
import {LandCustomerHeading,LandFormDetails} from '../components/land/LandFormDetails';
import LandOfferPicker from '../components/land/LandOfferPicker';
import LandOfferBanner from '../components/land/LandOfferBanner';
import {useLandData} from '../components/land/useLandData';
import {LandLoadState} from './HalaLandPage';
import {halaLandService} from '../services/halaLand';
import {normalizePage,validateStore} from '../services/halaLandValidation';
import {validateDraft} from '../data/draftEditor';
import {products} from '../data/products';
import {saudiRegions,landAddressPolicy} from '../data/saudiRegions';
import {useOrdersPreview} from '../context/OrdersPreviewContext';
const initialValues={name:'',phone:'',altPhone:'',region:'',city:'',district:'',address:'',nationalAddress:'',notes:''};
function Preview({page,store,checkout=false,cart=false}){
  const navigate=useNavigate(),[params,setParams]=useSearchParams();const options=page.settings;
  const inlineForm=options.skipCart&&!checkout&&!cart;
  const showForm=checkout&&!cart;
  const offer=page.offers.find(o=>o.id===params.get('offer'))||page.offers[0];
  const {createOrder}=useOrdersPreview();const [device,setDevice]=useState('mobile'),[values,setValues]=useState(initialValues),[payment,setPayment]=useState(store.cod?'cod':'paymob'),[errors,setErrors]=useState({}),[message,setMessage]=useState(''),[busy,setBusy]=useState(false),[order,setOrder]=useState(null);
  const lock=useRef(false),submissionId=useRef(crypto.randomUUID()),formRef=useRef(null);
  const product=products.find(p=>p.id===page.productId),storeReady=!Object.keys(validateStore(store)).length;
  const [expired,setExpired]=useState(()=>!!options.expiresAt&&Date.parse(options.expiresAt)<=Date.now());
  useEffect(()=>{let timer;function check(){if(!options.expiresAt){setExpired(false);return}const remaining=Date.parse(options.expiresAt)-Date.now();setExpired(remaining<=0);if(remaining>0)timer=setTimeout(check,Math.min(remaining,2147483647))}check();return ()=>clearTimeout(timer)},[options.expiresAt]);
  const total=Number(offer.price).toFixed(2),freeShipping=!!(halaLandPolicies.freeShipping||offer.freeShipping);
  const path=stage=>'/hala-land/preview/'+page.id+(stage?'/'+stage:'')+'?offer='+encodeURIComponent(offer.id);
  const update=(key,value)=>{setValues(current=>({...current,[key]:value}));setErrors(current=>({...current,[key]:undefined}));setMessage('')};
  const field=(key,label,props={})=><Field key={key} icon={key==='name'?'person':key==='phone'?'headset':key==='notes'?'edit':'location'} placeholder={label} label={label} value={values[key]} onChange={value=>update(key,value)} error={errors[key]} {...props}/>;
  async function submit(event){event.preventDefault();if(lock.current||order)return;setMessage('');const errors=validateDraft(values,product?[{...product,quantity:Number(offer.quantity)}]:[],{mode:'cod',codTotal:offer.price},landAddressPolicy);setErrors(errors);if(Object.keys(errors).length){setMessage('راجع بيانات الطلب الموضحة.');formRef.current?.querySelector('[aria-invalid="true"]')?.focus();return}lock.current=true;setBusy(true);try{const result=await halaLandService.submitOrder({pageId:page.id,values,payment,createOrder,products,submissionId:submissionId.current,expectedUpdatedAt:page.updatedAt,offerId:offer.id});setOrder(result)}catch(error){setMessage(error.message)}finally{lock.current=false;setBusy(false)}}
  function buy(){if(inlineForm){formRef.current?.scrollIntoView({behavior:'smooth',block:'start'});formRef.current?.focus({preventScroll:true});return}navigate(path(!options.skipCart&&!cart&&!checkout?'cart':'checkout'))}
  useEffect(()=>{if(order){formRef.current?.scrollIntoView({block:'start'});formRef.current?.focus({preventScroll:true})}},[order]);
  const offersSelector=<LandOfferPicker page={page} selectedId={offer.id} onSelect={id=>{setParams(current=>{current.set('offer',id);return current},{replace:true});setMessage('')}}/>;
  const orderForm=<div className={'land-order-wrap land-hala-form '+(options.formBeforeImages&&!checkout?'is-before-images':'')} ref={formRef} tabIndex={-1} id="land-order-form">{!order?<LandOfferBanner page={page}/>:null}{order?<Card className="land-order-success" role="status"><Icon name="circle-check"/><h1>شكرًا لطلبك!</h1><p className="land-thank-you-message">استلمنا طلبك، وسيتواصل معك أحد أفراد فريقنا لتأكيد تفاصيل الطلب. نرجو الرد على الاتصال حتى نتمكن من تأكيد طلبك وتجهيزه.</p><p className="land-help">هذه معاينة تجريبية محلية؛ لم يُرسل الطلب لفريق كود هيرو ولا توجد مكالمة تأكيد فعلية.</p><bdi dir="ltr">{order.id}</bdi><Link className="land-text-link" to={'/orders/'+order.id}>عرض الطلب في كود هيرو<Icon name="chevron-left"/></Link></Card>:<form onSubmit={submit} noValidate><div className="land-order-heading"><span className="land-local-badge">فورم طلب تجريبي</span><h1>{page.form.title}</h1>{page.form.description?<p>{page.form.description}</p>:null}<p>{product?.name||'المنتج غير متاح'}</p></div>
    {!storeReady?<LandNotice>أكمل إعدادات المتجر واحفظها قبل تجربة إرسال الطلب. <Link className="land-text-link" to="/hala-land/settings">إعداد المتجر</Link></LandNotice>:null}
    {offersSelector}<LandCustomerHeading/><fieldset disabled={busy||!storeReady} className="land-order-fields"><div className="land-grid">{field('name','الاسم بالكامل',{autoComplete:'name',maxLength:100})}{field('phone','رقم الجوال السعودي',{dir:'ltr',type:'tel',autoComplete:'tel',placeholder:'05XXXXXXXX',maxLength:20})}{field('region','المنطقة',{autoComplete:'address-level1',children:<><option value="">اختر المنطقة</option>{saudiRegions.map(region=><option key={region} value={region}>{region}</option>)}</>})}{field('address','العنوان بالتفصيل',{multiline:true,autoComplete:'street-address',placeholder:'المدينة، الحي، الشارع ورقم المبنى',maxLength:500})}{field('notes','ملاحظات العميل (اختياري)',{multiline:true,maxLength:500})}{field('nationalAddress','العنوان الوطني المختصر (اختياري)',{dir:'ltr',placeholder:'مثال: ABPE3294',maxLength:8})}</div>
      <fieldset className="land-payment-options"><legend>طريقة الدفع</legend>{store.cod?<label className={'land-payment-cod '+(payment==='cod'?'selected':'')}><input type="radio" name="payment" value="cod" checked={payment==='cod'} onChange={()=>setPayment('cod')}/><Icon name="wallet"/><span>الدفع عند الاستلام<small>تجربة محلية بدون إرسال فعلي</small></span></label>:null}{store.paymob?<label className={'land-payment-online '+(payment==='paymob'?'selected':'')}><input type="radio" name="payment" value="paymob" checked={payment==='paymob'} onChange={()=>setPayment('paymob')}/><Icon name="link"/><span className="land-payment-copy">الدفع أونلاين<small>بانتظار التفعيل · لا يوجد تحصيل</small><img className="land-payment-methods-image" src={paymentMethodsImage} alt="ماستركارد، فيزا، مدى، تابي، تمارا، Apple Pay — وسائل مقترحة عند التفعيل"/><small>وسائل مقترحة عند الربط</small></span></label>:null}</fieldset>
      {payment==='paymob'?<LandNotice>Paymob لم يُفعّل بعد؛ لا يمكن إتمام الدفع أو إنشاء طلب مدفوع في المعاينة.</LandNotice>:null}<div className="land-checkout-summary" aria-label="ملخص الطلب"><div><span>إجمالي المنتجات</span><strong><bdi>{total}</bdi> ر.س</strong></div><div><span>تكلفة الشحن</span><strong>{freeShipping?'شحن مجاني':'تُحدّد لاحقًا'}</strong></div><div className="land-order-total"><span>الإجمالي</span><strong><bdi>{total}</bdi> ر.س</strong></div></div><Button type="submit" className="land-order-submit" isDisabled={busy||payment!=='cod'||expired}>{busy?'جارٍ تسجيل الطلب…':payment==='cod'?(page.form.submitText||'اطلب الآن - الدفع عند الاستلام'):'Paymob · يتطلب ربط النظام'}</Button></fieldset><LandFormDetails page={page} store={store} offer={offer}/>{message?<p className="land-error" role="alert">{message}</p>:null}</form>}</div>;
  return <div className="land-preview-page" dir="rtl"><header className="land-preview-toolbar"><Link to={'/hala-land/pages/'+page.id+'/edit'}><Icon name="chevron-right"/><span>العودة للمحرر</span></Link><strong>معاينة محلية فقط</strong><div className="land-device-controls" role="group" aria-label="حجم المعاينة"><Button size="sm" variant={device==='mobile'?'primary':'ghost'} aria-pressed={device==='mobile'} onPress={()=>setDevice('mobile')}>هاتف</Button><Button size="sm" variant={device==='desktop'?'primary':'ghost'} aria-pressed={device==='desktop'} onPress={()=>setDevice('desktop')}>كمبيوتر</Button></div></header><div className="land-preview-note"><Icon name="info"/><span>لا يوجد نشر أو تحصيل أو تتبع فعلي. طلب COD التجريبي يظهر في جلسة كود هيرو الحالية فقط.</span></div>
    <div className={'land-device land-sitar land-device-'+device}>
      <LandTemplateHeader page={page} store={store} onBuy={buy}/>
      {checkout||cart?<Link className="land-checkout-back" to={path('')}><Icon name="chevron-right"/>العودة لصفحة المنتج</Link>:null}
      {options.showStock?<p className="land-stock-preview">المخزون في كتالوج المعاينة: <bdi>{product?.stock??'غير متاح'}</bdi></p>:null}
      {!checkout&&!cart?<>{options.imageLayout==='stacked'?<LandStackedStory page={page} product={product} offer={offer} expired={expired&&!order} onBuy={buy}></LandStackedStory>:<div className={'land-product-content land-sitar-main '+(options.imageLayout==='stacked'?'land-images-stacked ':'')+(options.formBeforeImages?'form-first':'')}><div className="land-landing-images"><LandSalesGallery page={page} product={product}/></div><div className="land-sitar-buy-column"><LandProductIntro page={page} product={product} offer={offer} onBuy={buy}/></div></div>}<LandTrustStrip page={page} store={store} offer={offer} onBuy={buy}/>{inlineForm?orderForm:null}<LandTrustSections page={page} store={store} onBuy={buy}/></>:showForm?orderForm:null}
      {cart?<div className="land-cart"><h1>ملخص السلة</h1><div className="land-product-summary">{product?.image?<img src={product.image} alt=""/>:null}<strong>{product?.name}</strong></div>{offersSelector}<div className="land-order-total"><span>الإجمالي</span><strong><bdi>{total}</bdi> ر.س</strong></div><Button isDisabled={expired} onPress={()=>navigate(path('checkout'))}>متابعة الشراء<Icon name="chevron-left"/></Button></div>:null}
      <LandStoreFooter store={store}/>
      {!checkout&&!cart&&!order?<LandStickyPurchaseBar offer={offer} store={store} expired={expired&&!order} staticBar={!options.stickyCta} onBuy={buy}/>:null}
    </div></div>;
}
export default function HalaLandPreviewPage({checkout=false,cart=false}){
  const {pageId}=useParams(),{data,error,retry}=useLandData();if(!data)return <div className="land-preview-page"><LandLoadState error={error} retry={retry}/></div>;const page=data.pages.find(p=>p.id===pageId);if(!page)return <div className="land-preview-page"><Card className="land-card land-empty"><h1>الصفحة غير موجودة على هذا المتصفح</h1><Link className="land-text-link" to="/hala-land">صفحات الهبوط</Link></Card></div>;return <Preview key={pageId+String(checkout)+String(cart)} page={normalizePage(page)} store={data.store} checkout={checkout} cart={cart}/>;
}
