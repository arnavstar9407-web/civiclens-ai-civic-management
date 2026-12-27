import Link from "next/link";
import { ArrowRight, ArrowUpRight, BarChart3, CheckCircle2, ClipboardList, MapPin, Navigation, Radar, ShieldCheck, Sparkles } from "lucide-react";
import { Brand } from "@/components/brand";
import { categoryIcons, categoryColors } from "@/components/icons";
import { categories } from "@/lib/domain";

function MapIllustration() {
  return <div className="hero-map" aria-label="Illustration of civic reports on a city map" role="img">
    <svg className="map-art" viewBox="0 0 600 430" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="blocks" width="83" height="65" patternUnits="userSpaceOnUse" patternTransform="rotate(-17)">
          <rect width="83" height="65" fill="#e5edf0"/>
          <rect x="5" y="5" width="32" height="24" rx="4" fill="#d3e0e4"/>
          <rect x="43" y="5" width="34" height="24" rx="4" fill="#d7e3e6"/>
          <rect x="5" y="35" width="45" height="23" rx="4" fill="#d5e1e5"/>
          <rect x="56" y="35" width="21" height="23" rx="4" fill="#cedde1"/>
          <path d="M0 0H83M0 0V65" stroke="#fff" strokeWidth="6"/>
        </pattern>
        <filter id="pinshadow"><feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity=".22"/></filter>
      </defs>
      <rect width="600" height="430" fill="url(#blocks)"/>
      <path d="M394 -15 C352 38 382 61 443 74 S531 123 561 102 L630 30 V-20Z" fill="#c6e2cc"/>
      <path d="M-20 270 C45 247 88 279 118 323 S165 377 205 440 H-20Z" fill="#c3e0cb"/>
      <path d="M-25 116 C120 119 196 182 297 207 S474 239 626 309" fill="none" stroke="#cbd8df" strokeWidth="23"/>
      <path d="M-25 116 C120 119 196 182 297 207 S474 239 626 309" fill="none" stroke="#fff" strokeWidth="16"/>
      <path d="M100 -20 C151 68 205 108 259 157 S348 304 382 454" fill="none" stroke="#fff" strokeWidth="13"/>
      <path d="M-15 377 C137 327 227 294 336 240 S519 130 624 110" fill="none" stroke="#fff" strokeWidth="11"/>
      <g fill="#829aa5" fontSize="10" fontFamily="Arial" letterSpacing="1.2">
        <text x="36" y="93">CENTRAL DISTRICT</text><text x="420" y="58">CITY PARK</text><text x="407" y="338">EAST WARD</text><text x="39" y="325">GREENWAY</text>
      </g>
      {[[163,124,"#e38a34"],[335,174,"#1760e3"],[454,239,"#2b9a70"],[224,292,"#8a62cf"],[390,84,"#1760e3"]].map(([x,y,color],i) =>
        <g key={i} transform={`translate(${x} ${y})`} filter="url(#pinshadow)">
          <path d="M0 15 C-3 10 -13 3 -13 -6 A13 13 0 1 1 13 -6 C13 3 3 10 0 15Z" fill={String(color)} stroke="#fff" strokeWidth="2.5"/>
          <circle cy="-6" r="4" fill="#fff"/>
        </g>)}
    </svg>
    <div className="map-top-label"><span className="live-dot"/> City overview</div>
    <div className="map-float"><span className="float-icon"><MapPin size={20}/></span><div><strong>Issue reported</strong><small>Road damage · High priority</small></div><CheckCircle2 size={17} className="float-check"/></div>
    <div className="map-compass"><Navigation size={17} fill="currentColor"/></div>
  </div>;
}

const steps = [
  { icon: ClipboardList, title: "Report an issue", text: "Add a description, photo and location in a few simple steps." },
  { icon: Radar, title: "Understand & prioritize", text: "Review suggested categories and priorities for faster triage." },
  { icon: BarChart3, title: "Track the outcome", text: "Follow status changes and see citywide insights in one place." }
];

export default function Home() {
  return <main className="landing">
    <header className="site-header"><div className="header-inner">
      <Brand/>
      <nav className="desktop-nav" aria-label="Main navigation"><a href="#how-it-works">How it works</a><a href="#categories">Issue categories</a><a href="#platform">Platform</a></nav>
      <Link className="button primary small" href="/workspace">Explore demo <ArrowUpRight size={16}/></Link>
    </div></header>
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15}/> SMART CIVIC PLATFORM</div>
          <h1>Better cities start<br/>with a <span>report.</span></h1>
          <p>CivicLens brings residents and city teams together to report, prioritize and resolve public infrastructure issues.</p>
          <div className="hero-actions"><Link className="button primary" href="/workspace/report">Report an issue <ArrowRight size={18}/></Link>
            <Link className="button secondary" href="/workspace">Explore the demo <ArrowUpRight size={17}/></Link></div>
          <div className="hero-note"><ShieldCheck size={16}/> Explore with fictional demo data</div>
        </div>
        <MapIllustration/>
      </div>
    </section>
    <section className="stat-strip" aria-label="Demonstration statistics"><div className="stat-inner">
      <div className="stat-label"><span className="live-dot"/> DEMO DATASET</div>
      {[["12","Sample reports"],["6","Issue categories"],["7","City departments"],["3","Tracking stages"]].map(([n,label]) => <div className="strip-stat" key={label}><strong>{n}</strong><span>{label}</span></div>)}
    </div></section>
    <section className="landing-section" id="how-it-works">
      <div className="section-heading"><div className="eyebrow">THE PROCESS</div><h2>From report to resolution</h2><p>A clear path for residents and the teams who serve them.</p></div>
      <div className="steps-grid">{steps.map(({icon: Icon,title,text},i) => <article className="step-card" key={title}>
        <span className="feature-icon"><Icon size={23}/></span><span className="step-number">0{i+1}</span><h3>{title}</h3><p>{text}</p>
      </article>)}</div>
    </section>
    <section className="landing-section category-section" id="categories">
      <div className="section-heading"><div className="eyebrow">WHAT YOU CAN REPORT</div><h2>Built for everyday city issues</h2></div>
      <div className="category-grid">{categories.slice(0,6).map(c => { const Icon = categoryIcons[c]; return <div className="category-card" key={c}><span style={{color:categoryColors[c]}}><Icon size={21}/></span>{c}</div>; })}</div>
    </section>
    <section className="platform-banner" id="platform"><div><div className="eyebrow">CIVICLENS WORKSPACE</div><h2>Explore the full reporting journey.</h2><p>Review reports, explore the map and follow updates in the demo workspace.</p></div><Link className="button primary" href="/workspace">Open workspace <ArrowRight size={18}/></Link></section>
    <footer className="site-footer"><Brand/><span>Citizen reporting · City operations</span><a href="#how-it-works">How it works</a></footer>
  </main>;
}
