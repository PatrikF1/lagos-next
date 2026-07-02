'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence, type Variants } from 'framer-motion';
import ScrollExpandMedia from '@/components/blocks/scroll-expansion-hero';

/* ─── palette (color tokens only — layout via Tailwind) ─── */
const C = {
  bg:         '#120B07',
  bgAlt:      '#1C1208',
  bgCard:     '#251A0E',
  amber:      '#C87D35',
  amberLt:    '#E09648',
  text:       '#F5EDE0',
  muted:      '#C4A882',
  dim:        '#8B7558',
  border:     'rgba(200,125,53,0.32)',
  borderSoft: 'rgba(245,237,224,0.09)',
};

const SERIF = "'Playfair Display', Georgia, serif";

/* ─── SVG logo mark ─── */
const LogoMark = ({ size = 30 }: { size?: number }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" style={{ color: C.amberLt, flexShrink: 0 }}>
    <path d="M16 14 H48 L34 32 V46 H40 V50 H24 V46 H30 V32 Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
    <circle cx="40" cy="20" r="2.6" fill="currentColor"/>
  </svg>
);

/* ─── fixed nav ─── */
function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  /* close on resize to desktop */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navLinks = ['Story', 'Menu', 'Gallery', 'Visit'];

  /* smooth-slide to a section, offset for the fixed header */
  const slideTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const target = id === '' ? document.body : document.getElementById(id);
    if (!target) return;
    const headerH = window.innerWidth >= 768 ? 72 : 68;
    const y = id === '' ? 0 : target.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top: y, behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="fixed inset-x-0 top-0 z-[200]">
      <header
        className="h-[68px] md:h-[72px] flex items-center border-b"
        style={{ background: 'rgba(18,11,7,0.88)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', borderColor: C.borderSoft }}
      >
        <div className="w-full max-w-[1180px] mx-auto px-5 md:px-7 flex items-center justify-between gap-4">

          {/* Logo */}
          <a href="#" onClick={slideTo('')} className="flex items-center gap-2.5 no-underline flex-shrink-0">
            <LogoMark size={28} />
            <span className="text-[18px] md:text-[20px] tracking-[0.12em] font-semibold" style={{ fontFamily: SERIF, color: C.text }}>
              LAGOS
            </span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {navLinks.map(s => (
              <a key={s} href={`#${s.toLowerCase()}`} onClick={slideTo(s.toLowerCase())}
                className="text-sm font-medium tracking-wide no-underline transition-colors duration-200"
                style={{ color: C.text, opacity: 0.85 }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = C.amberLt; (e.currentTarget as HTMLElement).style.opacity = '1'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = C.text; (e.currentTarget as HTMLElement).style.opacity = '0.85'; }}>
                {s}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a href="#visit" onClick={slideTo('visit')}
            className="hidden md:inline-flex items-center px-6 py-3 rounded-full text-[13px] font-bold tracking-[0.07em] uppercase no-underline flex-shrink-0 transition-opacity duration-200 hover:opacity-90"
            style={{ background: `linear-gradient(135deg,${C.amberLt},${C.amber})`, color: C.bg, boxShadow: '0 4px 18px -4px rgba(200,125,53,0.45)' }}>
            Reserve a Table
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-11 h-11 gap-[5px]"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
          >
            <span className="block w-5 h-px transition-all duration-200" style={{ background: C.text, transform: menuOpen ? 'translateY(6px) rotate(45deg)' : '' }} />
            <span className="block w-5 h-px transition-all duration-200" style={{ background: C.text, opacity: menuOpen ? 0 : 1 }} />
            <span className="block w-5 h-px transition-all duration-200" style={{ background: C.text, transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : '' }} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300 border-b"
        style={{
          maxHeight: menuOpen ? 320 : 0,
          background: 'rgba(18,11,7,0.97)',
          backdropFilter: 'blur(18px)',
          borderColor: C.borderSoft,
        }}
      >
        <nav className="flex flex-col px-5 py-4 gap-1">
          {navLinks.map(s => (
            <a key={s} href={`#${s.toLowerCase()}`}
              className="py-3 text-base font-medium no-underline border-b"
              style={{ color: C.text, borderColor: C.borderSoft }}
              onClick={slideTo(s.toLowerCase())}>
              {s}
            </a>
          ))}
          <a href="#visit"
            className="mt-4 py-3.5 rounded-full text-center text-[13px] font-bold tracking-[0.07em] uppercase no-underline"
            style={{ background: `linear-gradient(135deg,${C.amberLt},${C.amber})`, color: C.bg }}
            onClick={slideTo('visit')}>
            Reserve a Table
          </a>
        </nav>
      </div>

      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

/* ─── menu data ─── */
const MENU = {
  signature: [
    { name: "Diocletian's Negroni",        price: '€13', desc: 'Korčula bitter orange gin, sweet vermouth, Marjan rosemary-infused Campari, smoked orange peel.' },
    { name: 'Riva Sour',                   price: '€12', desc: 'Grape-skin rakija, fresh lemon, fig syrup, egg white, a drop of Adriatic sea salt.' },
    { name: 'Marjan Spritz',               price: '€11', desc: 'Rosemary gin, elderflower, prosecco, soda, charred rosemary sprig.' },
    { name: 'Salted Caramel Old Fashioned',price: '€14', desc: 'Bourbon, salted caramel, walnut bitters, smoked over Dalmatian olive wood.' },
    { name: 'Lagos Mule',                  price: '€12', desc: 'Vodka, fresh ginger, lime, our own kumquat cordial, ginger beer.' },
    { name: 'Bitter Korčula',              price: '€13', desc: 'Mezcal, Aperol, blood orange, Korčula bitter liqueur, chili-salt rim.' },
  ],
  classics: [
    { name: 'Martini, Dry',    price: '€12', desc: 'Gin or vodka, dry vermouth, olive or twist — stirred, never shaken.' },
    { name: 'Negroni',         price: '€11', desc: 'Gin, Campari, sweet vermouth, orange peel.' },
    { name: 'Whiskey Sour',    price: '€12', desc: 'Bourbon, lemon, sugar, egg white, angostura.' },
    { name: 'Daiquiri',        price: '€11', desc: 'White rum, fresh lime, sugar — nothing else needed.' },
    { name: 'Mojito',          price: '€10', desc: 'White rum, mint, lime, cane sugar, soda.' },
    { name: 'Espresso Martini',price: '€12', desc: 'Vodka, espresso, coffee liqueur, three beans.' },
  ],
  wine: [
    { name: 'Pošip, Korčula',       price: '€8 / €34', desc: 'Crisp white, stone fruit and salinity — glass or bottle.' },
    { name: 'Plavac Mali, Pelješac', price: '€9 / €38', desc: 'Full-bodied red, dark cherry, Dalmatian sun in a glass.' },
    { name: 'Croatian Prosecco',    price: '€9 / €40', desc: 'Dry, fine bubbles, served well-chilled on the terrace.' },
    { name: 'Rosé, Hvar',           price: '€8 / €34', desc: 'Pale, dry, made for sunset hours.' },
  ],
  bites: [
    { name: 'Pag Cheese & Fig',      price: '€9',  desc: 'Aged island cheese, fig jam, walnut crostini.' },
    { name: 'Dalmatian Pršut Board', price: '€14', desc: 'Air-dried prosciutto, olives, sun-dried tomato, flatbread.' },
    { name: 'Octopus Salad',         price: '€13', desc: 'Slow-cooked octopus, potato, capers, olive oil, lemon.' },
    { name: 'Marinated Olives',      price: '€6',  desc: 'Local olives, citrus zest, rosemary, chili.' },
  ],
};

const TABS = [
  { key: 'signature', label: 'Signature' },
  { key: 'classics',  label: 'Classics' },
  { key: 'wine',      label: 'Wine & Bubbles' },
  { key: 'bites',     label: 'Small Bites' },
] as const;

type TabKey = typeof TABS[number]['key'];

/* C — ambient bg per tab */
const TAB_BG: Record<TabKey, string> = {
  signature: '#1C1208',
  classics:  '#0D1318',
  wine:      '#1A0D12',
  bites:     '#141009',
};

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[13px] font-medium tracking-[0.18em] uppercase mb-3.5" style={{ color: C.amber }}>{children}</p>
);

/* ─── scroll-linked pour animation ─── */
function StoryMedia() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const pourY      = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const pourScale  = useTransform(scrollYProgress, [0, 0.4, 1], [1.0, 1.07, 1.02]);
  const shimmerX   = useTransform(scrollYProgress, [0.1, 0.7], ['-120%', '120%']);

  return (
    <div ref={ref} className="relative">
      {/* Main terrace frame */}
      <div className="rounded-[14px] overflow-hidden" style={{ border: `1px solid ${C.border}` }}>
        <Image src="/image-main.png" alt="Lagos rooftop terrace" width={600} height={750}
          className="w-full h-auto object-cover block" />
      </div>

      {/* Cocktail pour overlay card — scroll parallax + shimmer */}
      <motion.div
        className="hidden md:block absolute -bottom-10 -right-[8%] w-[54%] rounded-[14px] overflow-hidden"
        style={{ y: pourY, scale: pourScale, border: `1px solid ${C.border}`, boxShadow: '0 24px 60px -16px rgba(0,0,0,0.75)' }}
      >
        <Image src="/signature pour.png" alt="Signature cocktail pour" width={360} height={360}
          className="w-full h-auto object-cover block" />

        {/* Liquid shimmer sweep */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(105deg, transparent 30%, rgba(232,201,122,0.22) 50%, transparent 70%)',
            x: shimmerX,
            width: '200%',
          }}
        />

        {/* Subtle amber vignette bottom */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(200,125,53,0.18) 0%, transparent 50%)' }} />
      </motion.div>
    </div>
  );
}

/* ─── menu item animation variants ─── */
const itemVariants: Variants = {
  hidden:  { opacity: 0, y: 14 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.38, delay: i * 0.055, ease: [0.16, 1, 0.3, 1] } }),
};

/* ════════════════════════════════════════
   MENU SECTION — all four effects
   A: morphing tab pill (layoutId)
   B: spotlight card on hover
   C: ambient bg shift by tab
   D: amber line-draw entrance
════════════════════════════════════════ */
function MenuSection() {
  const [tab, setTab] = useState<TabKey>('signature');
  const [hovered, setHovered] = useState<null | typeof MENU[TabKey][0]>(null);

  return (
    <section id="menu" className="relative py-20 md:py-[120px] overflow-hidden transition-colors duration-700"
      style={{ background: TAB_BG[tab] }}>

      {/* D — amber line draw on entrance */}
      <motion.div
        className="absolute top-0 left-0 h-px w-full origin-left"
        style={{ background: `linear-gradient(90deg, ${C.amber}, ${C.amberLt}, ${C.amber})` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* B — floating spotlight card (desktop only) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key={hovered.name}
            className="hidden lg:flex fixed right-10 top-1/2 -translate-y-1/2 z-50 flex-col overflow-hidden rounded-2xl w-[320px] pointer-events-none"
            style={{ background: C.bgCard, border: `1px solid ${C.border}`, boxShadow: '0 32px 80px -16px rgba(0,0,0,0.8)' }}
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* image */}
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <Image src="/signature pour.png" alt={hovered.name} fill
                style={{ objectFit: 'cover', objectPosition: 'center 30%' }} />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.6) 100%)' }} />
            </div>
            {/* copy */}
            <div className="p-6">
              <p className="text-[11px] tracking-[0.14em] uppercase mb-2" style={{ color: C.amber }}>Signature</p>
              <h4 className="text-[22px] leading-tight mb-3" style={{ fontFamily: SERIF, color: C.text }}>
                {hovered.name}
              </h4>
              <p className="text-[13px] leading-relaxed" style={{ color: C.muted }}>{hovered.desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1180px] mx-auto px-5 md:px-6">
        {/* heading */}
        <div className="text-center mb-12 md:mb-14">
          <Eyebrow>The Menu</Eyebrow>
          <h2 className="text-[28px] md:text-[36px] lg:text-[42px] leading-[1.15]"
            style={{ fontFamily: SERIF, color: C.text }}>
            Crafted by hand, poured slowly.
          </h2>
        </div>

        {/* A — morphing tab pill */}
        <div className="flex justify-center flex-wrap gap-2.5 mb-10 md:mb-12">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="relative px-5 py-3 rounded-full text-[12px] md:text-[13px] font-semibold tracking-[0.06em] uppercase cursor-pointer min-h-[44px]"
              style={{
                color: tab === t.key ? C.bg : C.muted,
                border: `1px solid ${tab === t.key ? 'transparent' : C.borderSoft}`,
                transition: 'color 300ms, border-color 300ms',
                zIndex: 1,
              }}
            >
              {/* sliding pill background */}
              {tab === t.key && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: `linear-gradient(135deg, ${C.amberLt}, ${C.amber})` }}
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          ))}
        </div>

        {/* items — staggered + hover spotlight trigger */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-14 max-w-[980px] mx-auto"
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
          >
            {MENU[tab].map((item, i) => (
              <motion.div
                key={item.name}
                custom={i}
                variants={itemVariants}
                className="py-5 border-b group cursor-default"
                style={{ borderColor: C.borderSoft }}
                onMouseEnter={() => setHovered(item)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="flex justify-between items-baseline gap-4 mb-2">
                  <h3 className="text-[17px] md:text-[19px] relative inline-block"
                    style={{ fontFamily: SERIF, color: C.text }}>
                    {item.name}
                    <span className="absolute left-0 -bottom-0.5 h-px w-0 group-hover:w-full transition-all duration-500"
                      style={{ background: C.amber }} />
                  </h3>
                  <motion.span
                    className="font-semibold text-sm shrink-0"
                    style={{ color: C.amberLt }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.055 + 0.25 }}
                  >
                    {item.price}
                  </motion.span>
                </div>
                <p className="text-[13.5px] md:text-[14.5px] leading-relaxed" style={{ color: C.dim }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* bottom amber rule */}
      <motion.div
        className="absolute bottom-0 left-0 h-px w-full origin-right"
        style={{ background: `linear-gradient(90deg, ${C.amber}, ${C.amberLt}, ${C.amber})` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </section>
  );
}

/* ─── site sections (reveal after animation) ─── */
function SiteContent() {
  const [tab, setTab] = useState<TabKey>('signature');

  return (
    <div className="w-full" style={{ background: C.bg }}>

      {/* ── STORY ── */}
      <section id="story" className="py-20 md:py-[120px]" style={{ background: C.bg }}>
        <div className="max-w-[1180px] mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* Media */}
          <StoryMedia />

          {/* Copy */}
          <div className="pb-0 md:pb-10">
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="text-[28px] md:text-[36px] lg:text-[42px] leading-[1.15] mb-5"
              style={{ fontFamily: SERIF, color: C.text }}>
              Born on the stone of Diocletian&apos;s city.
            </h2>
            <p className="leading-[1.75] mb-4 text-[15px] md:text-base" style={{ color: C.muted }}>
              Lagos opened its doors in 2019 on a quiet rooftop above Split&apos;s old harbour, named for the warm Atlantic light its founders fell in love with on a trip down the Portuguese coast — and brought home to the Adriatic.
            </p>
            <p className="leading-[1.75] mb-8 text-[15px] md:text-base" style={{ color: C.muted }}>
              We pair Dalmatian ingredients — bitter orange from Korčula, rosemary off the Marjan hillside, our own grape-skin rakija — with classic bar craft. No rushing here.
            </p>
            <div className="flex gap-8 md:gap-10 pt-7 border-t" style={{ borderColor: C.borderSoft }}>
              {[['2019','Est.'],['40+','Cocktails'],['180°','Sea view']].map(([n,l]) => (
                <div key={l} className="flex flex-col gap-1">
                  <strong className="text-[26px] md:text-[30px]" style={{ fontFamily: SERIF, color: C.amberLt }}>{n}</strong>
                  <span className="text-[11px] tracking-[0.08em] uppercase" style={{ color: C.dim }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MENU ── */}
      <MenuSection />

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-20 md:py-[120px]" style={{ background: C.bg }}>
        <div className="max-w-[1180px] mx-auto px-5 md:px-6">
          <div className="text-center mb-12 md:mb-14">
            <Eyebrow>Gallery</Eyebrow>
            <h2 className="text-[28px] md:text-[36px] lg:text-[42px] leading-[1.15]"
              style={{ fontFamily: SERIF, color: C.text }}>
              An evening at Lagos.
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4" style={{ gridAutoRows: 200 }}>
            {[
              { span: true,  label: 'Terrace at golden hour',    img: '/image-main.png',       pos: 'center center' },
              { span: false, label: 'Professional barmen',       img: '/konobar.png',          pos: 'center center' },
              { span: false, label: 'Adriatic view',             img: '/image-main.png',       pos: '10% 40%' },
              { span: false, label: 'Signature pour',            img: '/signature pour.png',   pos: 'center 30%' },
              { span: true,  label: 'Evening on the rooftop',    img: '/image-main.png',       pos: 'center 70%' },
              { span: false, label: 'Sweet and sour',            img: '/koktel2.png',          pos: 'center center' },
            ].map(({ span, label, img, pos }, idx) => (
              <motion.div
                key={label}
                className="relative rounded-md overflow-hidden flex items-end p-3 md:p-4 cursor-default"
                style={{
                  gridRow: span ? 'span 2' : undefined,
                  background: `linear-gradient(155deg,${C.bgCard},${C.bgAlt})`,
                  border: `1px solid ${C.border}`,
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              >
                <Image src={img} alt={label} fill
                  style={{ objectFit: 'cover', objectPosition: pos, opacity: 0.78 }} />
                {/* Hover overlay */}
                <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: `linear-gradient(to top, rgba(200,125,53,0.25) 0%, transparent 60%)` }} />
                <span className="relative text-[10px] md:text-[11px] tracking-[0.1em] uppercase font-medium"
                  style={{ color: C.muted }}>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISIT ── */}
      <section id="visit" className="py-20 md:py-[120px]" style={{ background: C.bgAlt }}>
        <div className="max-w-[1180px] mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">

          <div>
            <Eyebrow>Visit Us</Eyebrow>
            <h2 className="text-[28px] md:text-[36px] lg:text-[42px] leading-[1.15] mb-4" style={{ fontFamily: SERIF, color: C.text }}>
              Find your table.
            </h2>
            <p className="text-[15px] md:text-base leading-[1.75] mb-8" style={{ color: C.muted }}>
              We hold a handful of terrace tables each evening for reservations. Walk-ins are always welcome at the bar.
            </p>
            <dl className="grid gap-6 mb-8">
              {[
                { dt: 'Address', dd: 'Obala Hrvatskog narodnog preporoda 5\n21000 Split, Croatia' },
                { dt: 'Hours',   dd: 'Mon–Thu  17:00 – 01:00\nFri–Sun  17:00 – 02:00' },
                { dt: 'Contact', dd: '+385 21 555 123\nhello@lagosbar.hr' },
              ].map(({ dt, dd }) => (
                <div key={dt}>
                  <dt className="text-[11px] tracking-[0.1em] uppercase mb-1.5" style={{ color: C.amber }}>{dt}</dt>
                  <dd className="m-0 text-[15px] leading-[1.65] whitespace-pre-line" style={{ color: C.text }}>{dd}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4">
              <a href="https://wa.me/38521555123" target="_blank" rel="noopener"
                className="px-7 py-4 rounded-full text-[13px] font-bold tracking-[0.06em] uppercase no-underline text-center"
                style={{ background: `linear-gradient(135deg,${C.amberLt},${C.amber})`, color: C.bg }}>
                Reserve via WhatsApp
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener"
                className="px-7 py-4 rounded-full text-[13px] font-bold tracking-[0.06em] uppercase no-underline text-center"
                style={{ border: `1.5px solid ${C.border}`, color: C.text }}>
                Instagram
              </a>
            </div>
          </div>

          {/* Map — stacks below on mobile */}
          <div className="rounded-[14px] overflow-hidden w-full aspect-[4/3] md:aspect-[4/5]"
            style={{ border: `1px solid ${C.border}`, filter: 'grayscale(0.3) brightness(0.85)' }}>
            <iframe
              title="Lagos bar location on Split waterfront"
              src="https://www.openstreetmap.org/export/embed.html?bbox=16.434%2C43.505%2C16.448%2C43.512&layer=mapnik&marker=43.5083%2C16.4402"
              loading="lazy"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="pt-14 pb-8 px-5" style={{ background: C.bg, borderTop: `1px solid ${C.borderSoft}` }}>
        <div className="max-w-[1180px] mx-auto flex flex-col items-center gap-4 text-center">
          <a href="#" className="flex items-center gap-2.5 no-underline">
            <LogoMark size={26} />
            <span className="text-[17px] tracking-[0.12em]" style={{ fontFamily: SERIF, color: C.text }}>LAGOS</span>
          </a>
          <p className="text-sm" style={{ color: C.dim }}>Rooftop cocktails on the Split waterfront.</p>
          <div className="flex gap-6 flex-wrap justify-center">
            {[['Instagram','https://instagram.com'],['WhatsApp','https://wa.me/38521555123'],['Email','mailto:hello@lagosbar.hr']].map(([label,href]) => (
              <a key={label} href={href} target="_blank" rel="noopener"
                className="text-[13px] tracking-wide no-underline" style={{ color: C.muted }}>{label}</a>
            ))}
          </div>
          <p className="text-[11px] mt-4" style={{ color: C.dim }}>© {new Date().getFullYear()} Lagos Bar, Split. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="w-full" style={{ background: C.bg }}>
        <ScrollExpandMedia
          mediaType="image"
          mediaSrc="/signature pour.png"
          bgImageSrc="/image-main.png"
          title="Lagos Bar"
          date="Split · Croatia"
          scrollToExpand="Scroll to explore"
          textBlend
        >
          <SiteContent />
        </ScrollExpandMedia>
      </main>
    </>
  );
}
