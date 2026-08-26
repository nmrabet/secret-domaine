import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, MapPin, Waves } from "lucide-react";
import { useI18n } from "@/i18n";
import hero from "@/assets/hero-estate-sunset.jpg";
import pool from "@/assets/pool.jpg";
import terrace from "@/assets/terrace-summer-kitchen.jpg";

export function HomePage() {
  const { t } = useI18n();
  return <>
    <section className="home-hero"><img src={hero} alt="Secret Domaine au coucher du soleil" fetchPriority="high" /><div className="hero-veil home-hero__veil" /><div className="home-hero__content reveal"><p className="eyebrow">{t.home.heroEyebrow}</p><h1>{t.home.heroTitle}</h1><p>{t.home.heroIntro}</p><div className="hero-actions"><Link to="/reserver" className="btn btn-primary">{t.common.checkAvailability}</Link><Link to="/le-domaine" className="btn btn-ghost-light">{t.common.discoverEstate}</Link></div></div><a href="#intro" className="scroll-cue" aria-label="Découvrir"><ArrowDown /></a></section>
    <section id="intro" className="section intro-section"><div><p className="eyebrow text-terracotta">Secret Domaine · Laghet</p><h2>{t.home.introTitle}</h2></div><div><p className="lead">{t.home.introText}</p><Link to="/le-domaine" className="text-link">{t.common.discover} <ArrowRight /></Link></div></section>
    <section className="stats-band" aria-label={t.home.statsTitle}><div><strong>1 800</strong><span>{t.stats.land}</span></div><div><strong>180</strong><span>{t.stats.living}</span></div><div><strong>160</strong><span>{t.stats.terrace}</span></div><div><Waves/><span>{t.stats.pool}</span></div></section>
    <section className="split-feature"><div className="split-feature__image"><img src={pool} alt="Piscine privée bordée de végétation méditerranéenne" loading="lazy" /></div><div className="split-feature__copy"><p className="eyebrow text-terracotta">L'art de vivre dehors</p><h2>{t.home.outdoorTitle}</h2><p>{t.home.outdoorText}</p><Link to="/galerie" className="text-link">{t.nav.gallery} <ArrowRight /></Link></div></section>
    <section className="section location-teaser"><div className="location-card"><MapPin/><p className="eyebrow">Laghet · Côte d'Azur</p><h2>{t.home.locationTitle}</h2><p>{t.home.locationText}</p><p className="privacy-note">{t.home.locationPrivacy}</p><Link to="/localisation" className="btn btn-secondary">{t.nav.location}</Link></div><img src={terrace} alt="Terrasse et cuisine d'été de Secret Domaine" loading="lazy" /></section>
    <section className="closing-cta"><p className="eyebrow">Secret Domaine</p><h2>{t.home.ctaTitle}</h2><Link to="/reserver" className="btn btn-primary">{t.common.checkAvailability}</Link></section>
  </>;
}
