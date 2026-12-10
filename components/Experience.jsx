'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import { CFG, HOOKS, INTENTS, ROOMS, SOC } from '../lib/data';
import { Icon, IconDefs } from './Icons';
import { startAudio, tone } from '../lib/audio';

const SHARE_TEXT = 'Akure Airport Hotel: room tours, offers and events. Scan the QR code or tap the link.';
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Reveal-on-scroll wrapper. Pass `force` to control it manually (used by the hero). */
function Rv({ as: T = 'div', d, force, className = '', style, children, ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (force !== undefined || !ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [force]);
  const on = force !== undefined ? force : seen;
  return <T ref={ref} className={`rv ${on ? 'in' : ''} ${className}`} style={{ '--d': d, ...style }} {...rest}>{children}</T>;
}

/* Slow drifting dotted trails behind everything */
function Background() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d');
    let w, h, t = 0, raf;
    const rs = () => { w = c.width = (innerWidth / 2) | 0; h = c.height = (innerHeight / 2) | 0; x.fillStyle = '#06130e'; x.fillRect(0, 0, w, h); };
    rs(); addEventListener('resize', rs);
    const P = Array.from({ length: 110 }, (_, i) => ({ x: Math.random() * 600, y: Math.random() * 900, k: i % 3 }));
    const f = () => {
      t += 0.004; x.fillStyle = 'rgba(6,19,14,.06)'; x.fillRect(0, 0, w, h);
      P.forEach((p) => {
        const a = Math.sin(p.x * 0.011 + t * 5) * 2 + Math.cos(p.y * 0.014 - t * 4) * 2.2;
        p.x += Math.cos(a) * 0.55; p.y += Math.sin(a) * 0.55;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0; if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        x.fillStyle = p.k ? 'rgba(40,200,125,.7)' : 'rgba(232,183,104,.55)'; x.fillRect(p.x, p.y, 2, 2);
      });
      if (!reduced()) raf = requestAnimationFrame(f);
    };
    f();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); };
  }, []);
  return <canvas id="bg" ref={ref} aria-hidden="true" />;
}

/* Room photos glide slowly left, then right, and pause when touched */
function Rooms() {
  const el = useRef(null);
  useEffect(() => {
    const e = el.current;
    let pos = 0, v = 0, dir = 1, hold = 0, raf;
    const pause = () => { hold = performance.now() + 4500; pos = e.scrollLeft; };
    const sync = () => { if (performance.now() < hold) pos = e.scrollLeft; };
    ['pointerdown', 'touchstart', 'wheel'].forEach((n) => e.addEventListener(n, pause, { passive: true }));
    e.addEventListener('scroll', sync, { passive: true });
    const f = () => {
      const max = e.scrollWidth - e.clientWidth;
      if (performance.now() > hold && max > 0) {
        v += (dir * 0.55 - v) * 0.03; pos += v;
        if (pos >= max) { pos = max; dir = -1; } else if (pos <= 0) { pos = 0; dir = 1; }
        e.scrollLeft = pos;
      }
      raf = requestAnimationFrame(f);
    };
    if (!reduced()) f();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="rooms" ref={el} aria-label="Room photos">
      {ROOMS.map((r, i) => (
        <div className="room" key={i}>
          <img src={r.src} alt={`${r.cat} room`} decoding="async" loading={i < 2 ? 'eager' : 'lazy'} />
          <div className="cap"><em>{r.cat}</em><h3>{r.txt}</h3></div>
        </div>
      ))}
    </div>
  );
}

export default function Experience() {
  const [entered, setEntered] = useState(false);
  const [sel, setSel] = useState(null);
  const [toastText, setToastText] = useState('');
  const [today, setToday] = useState('');
  const [pop, setPop] = useState(false);
  const [dock, setDock] = useState(false);
  const [done, setDone] = useState({});
  const tour = useRef(0);
  const toastTimer = useRef(null);

  useEffect(() => { setToday(new Date().toISOString().slice(0, 10)); }, []);

  const toast = (t) => { setToastText(t); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToastText(''), 4200); };
  const stopTour = () => { tour.current = 0; document.documentElement.style.scrollBehavior = ''; };
  const startTour = () => {
    if (reduced()) return;
    const de = document.documentElement, y0 = scrollY, t0 = performance.now();
    const dur = Math.max(20000, (de.scrollHeight - innerHeight - y0) / 0.12);
    tour.current = 1; de.style.scrollBehavior = 'auto';
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((n) => addEventListener(n, stopTour, { once: true, passive: true }));
    const step = (now) => {
      if (!tour.current) return;
      const p = Math.min(1, (now - t0) / dur), e = 0.5 - Math.cos(Math.PI * p) / 2, end = de.scrollHeight - innerHeight;
      scrollTo(0, y0 + (end - y0) * e);
      if (p < 1) requestAnimationFrame(step); else stopTour();
    };
    requestAnimationFrame(step);
  };
  const enter = () => { startAudio(); setEntered(true); setTimeout(() => setPop(true), 2600); };
  const closePop = () => { setPop(false); setDock(true); setTimeout(startTour, 1600); };
  useEffect(() => {
    if (!pop) return;
    const k = (e) => { if (e.key === 'Escape') closePop(); };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [pop]);
  const followed = (key) => { tone(784, 0, 0.8, 0.08); setDone((d) => ({ ...d, [key]: true })); };
  const cards = () => SOC.map((x, i) => {
    const I = Icon[x.key];
    return (
      <a key={x.key} className={`sc${i ? '' : ' first'}${done[x.key] ? ' done' : ''}`} style={{ '--i': i }} href={x.url} target="_blank" rel="noopener noreferrer" onClick={() => followed(x.key)}>
        <I /><div><b>{x.name}</b><small>{x.sub}</small></div><i className="go">{done[x.key] ? '✓ Opened' : x.cta}</i>
      </a>
    );
  });

  const pick = (i) => { tone(880, 0, 0.5, 0.06); setSel(i); };
  const submit = (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const m = `Hello Akure Airport Hotel, I’d like to check availability.\nName: ${f.get('nm')}\nCheck-in: ${f.get('ci')}\nCheck-out: ${f.get('co')}\nGuests: ${f.get('g')}\nRoom: ${f.get('rm')}\n(Sent from the QR experience)`;
    tone(660, 0, 0.6, 0.08);
    window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(m)}`, '_blank');
  };
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(CFG.shareUrl); toast('Link copied. Paste it anywhere to share.'); } catch (e) { toast(CFG.shareUrl); }
  };
  const share = async () => {
    tone(784, 0, 0.6, 0.07);
    try {
      const blob = await (await fetch('/qr.png')).blob();
      const file = new File([blob], 'akure-airport-hotel-qr.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Akure Airport Hotel', text: `${SHARE_TEXT}\n${CFG.shareUrl}` });
        return;
      }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    if (navigator.share) {
      try { await navigator.share({ title: 'Akure Airport Hotel', text: SHARE_TEXT, url: CFG.shareUrl }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    copyLink();
  };
  const bolt = () => {
    try { navigator.clipboard.writeText(CFG.place); } catch (e) { /* ignore */ }
    toast('Destination copied. Paste it into Bolt as your drop-off.');
    setTimeout(() => window.open(CFG.bolt, '_blank'), 900);
  };

  const words = 'Akure, you deserve a better stay.'.split(' ');
  const ticker = [...HOOKS, ...HOOKS];
  const it = sel !== null ? INTENTS[sel] : null;

  return (
    <div className={entered ? 'live' : ''}>
      <IconDefs /><Background /><div className="orb o1" /><div className="orb o2" /><div className="ring" />
      <div className="lb t" /><div className="lb b" />

      <div id="splash" className={entered ? 'gone' : ''}>
        <div className="rw" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <img src="/logo.png" alt="Airport Hotel" />
        <p>Your stay begins here</p>
        <button className="btn" onClick={enter}>Enter the experience</button>
      </div>

      <div className={`pop${pop ? ' show' : ''}`} role="dialog" aria-modal="true" aria-label="Follow Akure Airport Hotel" onClick={(e) => { if (e.target === e.currentTarget) closePop(); }}>
        <div className="sheet">
          <img className="lg2" src="/logo.png" alt="Airport Hotel" />
          <h2>Follow Akure Airport Hotel</h2>
          <p>Room tours, offers and events first, on your favourite app. It takes 5 seconds.</p>
          <div>{cards()}</div>
          <button className="skip" onClick={closePop}>Continue to the hotel</button>
        </div>
      </div>
      <nav className={`dock${dock ? ' on' : ''}`} aria-label="Follow us">
        <span>Follow us</span>
        {SOC.map((x) => { const I = Icon[x.key]; return <a key={x.key} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.name}><I /></a>; })}
      </nav>

      <header className="hero">
        <div className="hbg" style={{ backgroundImage: `url(${ROOMS[0].src})` }} />
        <div className="wrap">
          <Rv as="img" className="lg" d="1.2s" force={entered} src="/logo.png" alt="Akure Airport Hotel" />
          <h1>{words.map((w, i) => (<Fragment key={i}><span style={{ '--i': i }}>{w}</span>{' '}</Fragment>))}</h1>
          <Rv as="p" d="3s" force={entered}>Follow us for room tours, offers and events, then stay close to the airport.</Rv>
          <Rv as="a" className="btn" d="3.2s" force={entered} href="#follow">Follow us</Rv>
          <Rv as="a" className="btn ghost" d="3.3s" force={entered} href="#enquire">Check availability</Rv>
        </div>
      </header>

      <section id="follow"><div className="wrap">
        <Rv as="h2">Join the Airport Hotel family</Rv>
        <Rv as="p" d=".1s">Pick your favourite and follow. Like, follow or share to stay in the loop.</Rv>
        <Rv d=".2s">{cards()}</Rv>
      </div></section>

      <div className="hooks" aria-hidden="true"><div>{ticker.map((s, i) => <span key={i}>{s}</span>)}</div></div>

      <section id="why"><div className="wrap">
        <Rv as="h2">What’s bringing you to Akure?</Rv>
        <Rv as="p" d=".1s">Pick one and we’ll show you the right way in.</Rv>
        <Rv className="intents" d=".2s">
          {INTENTS.map((x, i) => (
            <button key={i} className="intent" aria-pressed={sel === i} onClick={() => pick(i)}>
              <span>{x.icon}</span><b>{x.title}</b>{x.sub}
            </button>
          ))}
        </Rv>
        <Rv id="panel" className="glass" d=".3s" aria-live="polite">
          {it ? (<div key={sel}><h3>{it.title}</h3><p>{it.body}</p><a className="btn" href={it.href}>{it.cta}</a></div>) : <p>Choose an option above.</p>}
        </Rv>
      </div></section>

      <section id="rooms">
        <div className="wrap">
          <Rv as="h2">Find your space</Rv>
          <Rv as="p" d=".1s">Real rooms, real comfort. Tap and hold to look closer.</Rv>
        </div>
        <Rooms />
        <div className="wrap"><Rv as="p" className="note">Rates are confirmed by the hotel when you enquire.</Rv></div>
      </section>

      <section id="enquire"><div className="wrap">
        <Rv as="h2">Ask about your dates</Rv>
        <Rv as="p" d=".1s">This opens WhatsApp with your details filled in. The hotel replies to confirm availability.</Rv>
        <Rv as="form" className="glass" d=".2s" onSubmit={submit}>
          <label htmlFor="ci">Check-in</label><input id="ci" name="ci" type="date" min={today} required />
          <label htmlFor="co">Check-out</label><input id="co" name="co" type="date" min={today} required />
          <label htmlFor="g">Guests</label><select id="g" name="g" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select>
          <label htmlFor="rm">Room type</label><select id="rm" name="rm"><option>Diplomatic</option><option>Executive</option><option>Not sure yet</option></select>
          <label htmlFor="nm">Your name</label><input id="nm" name="nm" placeholder="Full name" required />
          <button className="btn" type="submit">Send enquiry on WhatsApp</button>
        </Rv>
      </div></section>

      <section><div className="wrap">
        <Rv as="h2">Find us</Rv>
        <Rv as="p" d=".1s">Choose how you’d like to get here.</Rv>
        <Rv className="grid" d=".2s">
          <a className="glass" href={CFG.gmaps} target="_blank" rel="noopener noreferrer">Google Maps<span>Open directions</span></a>
          <a className="glass" href={CFG.apple} target="_blank" rel="noopener noreferrer">Apple Maps<span>Open directions</span></a>
          <button className="glass" onClick={bolt}>Bolt<span>Book a ride</span></button>
        </Rv>
        <Rv as="h3" className="sub">More ways to reach us</Rv>
        <Rv className="grid">
          <a className="glass" href={`https://wa.me/${CFG.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp<span>Ask us anything</span></a>
          <a className="glass" href={CFG.website} target="_blank" rel="noopener noreferrer">Our website<span>Full details</span></a>
        </Rv>
      </div></section>

      <section><div className="wrap qr">
        <Rv as="h2">Share with anyone, anywhere</Rv>
        <Rv as="p" d=".1s">Send the QR code and link to friends, family and colleagues. Print it on flyers, tables and room cards.</Rv>
        <Rv as="img" d=".2s" src="/qr.png" alt="QR code for Akure Airport Hotel" />
        <Rv className="shr" d=".3s">
          <button className="btn" onClick={share}>Share the QR code and link</button>
          <div className="row">
            <a className="btn ghost" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${CFG.shareUrl}`)}`}>WhatsApp</a>
            <a className="btn ghost" target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(CFG.shareUrl)}`}>Facebook</a>
            <button className="btn ghost" onClick={copyLink}>Copy link</button>
            <a className="btn ghost" href="/qr.png" download="akure-airport-hotel-qr.png">Save QR</a>
          </div>
        </Rv>
      </div></section>

      <footer><div className="wrap">Concept by TEKNNUKU Studio for Akure Airport Hotel.<br />Enquiries go to the hotel on WhatsApp. Live availability is not connected yet.</div></footer>
      <div id="toast" role="status" className={toastText ? 'on' : ''}>{toastText}</div>
    </div>
  );
}
