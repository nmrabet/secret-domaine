import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n";
import { publicNavigation } from "@/config/site";

export function Brand({ light = false }: { light?: boolean }) {
  return <Link to="/" className={`brand ${light ? "text-sand" : "text-ink"}`} aria-label="Secret Domaine — Accueil"><span>SECRET</span><strong>DOMAINE</strong></Link>;
}

export function Header({ solid = false }: { solid?: boolean }) {
  const { t, locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 30); onScroll(); window.addEventListener("scroll", onScroll); return () => window.removeEventListener("scroll", onScroll); }, []);
  const filled = solid || scrolled || open;
  return <header className={`site-header ${filled ? "site-header--filled" : "site-header--transparent"}`}>
    <div className="site-header__inner">
      <Brand light={!filled} />
      <nav className="desktop-nav" aria-label="Navigation principale">
        {publicNavigation.slice(1).map((item) => <Link key={item.key} to={item.to} className="nav-link">{t.nav[item.key]}</Link>)}
      </nav>
      <div className="header-actions">
        <button className="lang-switch" onClick={() => setLocale(locale === "fr" ? "en" : "fr")} aria-label={t.meta.switchTo}>{locale === "fr" ? "EN" : "FR"}</button>
        <Link to="/reserver" className="btn btn-primary btn-compact">{t.nav.book}</Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? t.nav.close : t.nav.openMenu}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <nav className="mobile-nav" aria-label="Navigation mobile">{publicNavigation.map((item) => <Link key={item.key} to={item.to} onClick={() => setOpen(false)}>{t.nav[item.key]}</Link>)}<Link to="/reserver" onClick={() => setOpen(false)}>{t.nav.book}</Link></nav>}
  </header>;
}

export function Footer() {
  const { t, locale, setLocale } = useI18n();
  return <footer className="site-footer"><div className="footer-grid"><div><Brand light /><p>Une adresse confidentielle entre collines et Riviera, imaginée pour ralentir.</p></div><div><span className="eyebrow">Explorer</span>{publicNavigation.slice(1).map((item) => <Link key={item.key} to={item.to}>{t.nav[item.key]}</Link>)}</div><div><span className="eyebrow">Séjourner</span><Link to="/reserver">{t.nav.book}</Link><Link to="/contact">{t.nav.contact}</Link><button onClick={() => setLocale(locale === "fr" ? "en" : "fr")}>{t.meta.switchTo}</button></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Secret Domaine</span><div><Link to="/mentions-legales">{t.nav.legalNotice}</Link><Link to="/politique-de-confidentialite">{t.nav.privacy}</Link><Link to="/conditions-generales">{t.nav.terms}</Link></div></div></footer>;
}

function CookieBanner(){const {locale}=useI18n();const [visible,setVisible]=useState(false);const [custom,setCustom]=useState(false);useEffect(()=>setVisible(!localStorage.getItem("sd-cookie-choice")),[]);const choose=(value:string)=>{localStorage.setItem("sd-cookie-choice",value);setVisible(false)};if(!visible)return null;return <div className="cookie-banner" role="dialog" aria-label="Cookies"><div><p className="eyebrow">{locale==="fr"?"Votre confidentialité":"Your privacy"}</p><h2>{locale==="fr"?"Une expérience à votre mesure":"An experience tailored to you"}</h2><p>{locale==="fr"?"Cette maquette utilise uniquement un stockage local essentiel pour mémoriser vos préférences.":"This preview only uses essential local storage to remember your preferences."}</p>{custom&&<label className="check-line"><input type="checkbox" defaultChecked disabled/>{locale==="fr"?"Préférences essentielles (toujours actives)":"Essential preferences (always active)"}</label>}</div><div><button className="btn btn-primary" onClick={()=>choose("all")}>{locale==="fr"?"Tout accepter":"Accept all"}</button><button className="btn btn-secondary" onClick={()=>choose("essential")}>{locale==="fr"?"Tout refuser":"Reject all"}</button><button onClick={()=>setCustom(!custom)}>{locale==="fr"?"Personnaliser":"Customise"}</button></div></div>}
export function PublicLayout({ children, solidHeader = false }: { children: ReactNode; solidHeader?: boolean }) { return <><Header solid={solidHeader} /><main>{children}</main><Footer /><CookieBanner/></>; }
