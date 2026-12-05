import logo from '../../assets/brand/cod-hero-english-light.png';
import darkLogo from '../../assets/brand/cod-hero-english-dark.png';

// Use the supplied artwork without recreating its lettering.
export function BrandBolt({className=''}){return <svg className={'cod-brand-bolt '+className} viewBox="0 0 48 80" aria-hidden="true" focusable="false"><path d="M24 0H48L29 29H48L5 80L18 43H0Z" fill="currentColor"/></svg>}
export function BrandLogo(){return <span className="cod-brand-logo" dir="ltr"><img className="cod-brand-artwork" src={logo} width="472" height="102" alt="COD HERO — كود هيرو"/><img className="cod-brand-artwork cod-brand-artwork--dark" src={darkLogo} width="472" height="102" alt="COD HERO — كود هيرو"/><span className="cod-brand-compact" role="img" aria-label="كود هيرو"><BrandBolt/></span></span>}
