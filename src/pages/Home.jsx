// / and /ms: Home. Owner: HOME. The launch Home (R1+, rulings C51 to C53) after the visual pass of 31 December
// 2026 (DIRECTION sections 1, 2 and 4): one light surface sequence with soft ramps, nothing crossing a section's
// edge, one type hierarchy, one front-on phone.
//
// Six blocks, then the footer:
// 1. The hero (hero mint): the owner's photo of the hand holding BYKI OBD, full bleed (HomeHero); the words on
//    the left in ink. The hero's primary is the header action for the build's commerce state (03b §6.14):
//    "Check compatibility" until the store opens, "Buy BYKI OBD" after.
// 2. #why (mist): the problem, answer first, the four systems a check covers, and the app: one front-on phone
//    with the results design screen (it left the hero with the K1 render), two halves of equal weight. Its ramp
//    continues the hero's lower edge (data-from="hero" with the hero's own bottom row, home.css).
// 3. The story (paper): "Plug in. Scan. Understand." as three cards, each an H3 kicker, its line and its proof (the
//    port drawing, the demo teaser's example check, the code card with the limit line): three columns from 1024 px,
//    a scroll-snap row below (one card per view, the next one peeking), so the phone page stays short without
//    losing a word. The old #plug-in, #scan and #understand ids are the cards, so deep links still land.
// 4. The band (Ask a mechanic): its line is the H2; the app's Ask a mechanic design screen in the one phone, inside
//    the band (the owner's feedback, 31 December 2026: show the app's own Ask a mechanic screen, not a card).
// 5. #fits (mist): the question, the honest rule, the guide link and the quick check.
// 6. #get (studio): SYSTEM's purchase section in every commerce state (no bridge). The section shows the two
//    limits itself, inside its words column, in every state (H-S2, 20:38), so Home no longer adds its own copy
//    (and drops the old #limits id: no link in the tree used it). The next-action bar steps aside while it is in view.
// - The quick check (#fits) sends make, year and fuel to /compatibility as query parameters (03 §3.2). On the
//   page it answers only what 03b §6.3 decides from the fuel or an unknown year; the threshold year and the
//   tested cars live with the full checker (rulings C10 and C20), so no year rule is printed here.
// - JavaScript budget (Home is the heaviest content page): the quick check's three selects are written here
//   with the exact markup of Form.jsx's <Field as="select">, so Home does not load the whole form kit. See
//   request home-004.
import '../styles/pages/home.css';
import { useState } from 'react';
import { HomeHero } from '../components/home/HomeHero.jsx';
import { Chapter, Ledger } from '../components/Sections.jsx';
import { Band } from '../components/Band.jsx';
import { Connector } from '../components/Connector.jsx';
import { Limit, Status } from '../components/Rows.jsx';
import { Actions, Button, ButtonLink } from '../components/Button.jsx';
import { NextBar } from '../components/Bars.jsx';
import { Text } from '../components/Text.jsx';
import { Link, localize, navigate } from '../components/Link.jsx';
import { useAction } from '../components/Header.jsx';
import { PhoneFrame } from '../components/PhoneFrame.jsx';
import { Teaser } from '../demo/Teaser.jsx';
import { BuyModule } from '../commerce/BuyModule.jsx';
import heroHand from '../assets/img/home/hero-hand.js';
import heroHandNarrow from '../assets/img/home/hero-hand-narrow.js';
import screenEn from '../assets/img/app/screen-results-open.js';
import screenMs from '../assets/img/app/screen-ms-results-open.js';
import askEn from '../assets/img/app/screen-ask.js';
import askMs from '../assets/img/app/screen-ms-ask.js';
import { useWords } from '../content/index.js';
import { usePage } from '../lib/page.js';
import { demoOn } from '../lib/demo.js';

/** The story's columns keep the old chapters' ids, so deep links still land (plan §4.1, C51). */
const STORY = ['plug-in', 'scan', 'understand'];

/** The quick check's years, newest first (03b §6.3), then "I don't know". */
const YEARS = Array.from({ length: 2027 - 1995 + 1 }, (_, i) => String(2027 - i));
const FUELS = ['petrol', 'diesel', 'hybrid', 'ev'];

/** Hyphenated words in headings and plain lines never break at the hyphen ("kira-kira"). */
function keepHyphens(text) {
  if (!text || !text.includes('-')) return text;
  return text.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="u-nowrap">{part}</span> : part));
}

/** The H1: the line with its lit phrase (one per view; ink on the hero, so it stays one line). */
function LitLine({ title, lit }) {
  const at = lit ? title.indexOf(lit) : -1;
  if (at < 0) return title;
  return <>{title.slice(0, at)}<span className="lit">{lit}</span>{title.slice(at + lit.length)}</>;
}

/**
 * The verdict where the fuel or an unknown year settles it (the owner's compatibility file, 1 January 2027): Not
 * supported (fully electric) and Check with us first (a car without its year). Otherwise null: the full checker
 * answers, as src/pages/compatibility/verdict.js.
 */
function verdictFor(fuel, year) {
  if (fuel === 'ev') return { text: 'ev', word: 'notSupported', tone: 'none', next: true };
  if (fuel && year === 'unknown') return { text: 'unknown', word: 'ask', tone: 'warn' };
  return null;
}

/**
 * One select of the quick check: the markup <Field as="select"> renders for a label and options with no hint,
 * error or optional mark (src/components/Form.jsx; 02 §9.14), styled by components.css. Kept here for the
 * JavaScript budget (see the header); if Field's markup changes, change this with it.
 */
function Select({ id, label, options, ...rest }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{label}</label>
      <select {...rest} id={id} className="field__input">
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function QuickCheck({ w, label, open }) {
  const { lang } = usePage();
  const [car, setCar] = useState({ make: '', year: '', fuel: '' });
  const f = w.form;
  const action = localize('/compatibility', lang);
  const v = verdictFor(car.fuel, car.year);
  const change = (key) => (e) => setCar((c) => ({ ...c, [key]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const q = new URLSearchParams();
    for (const key of ['make', 'year', 'fuel']) if (car[key]) q.set(key, car[key]);
    const qs = q.toString();
    navigate(qs ? `${action}?${qs}` : action);
  };
  const choose = { value: '', label: f.choose };
  return (
    <form className="qc" action={action} method="get" onSubmit={submit} aria-labelledby="fits-h">
      <div className="qc__fields">
        <Select
          id="qc-make" name="make" label={f.make} value={car.make} onChange={change('make')}
          options={[choose, ...f.makes.map((m) => ({ value: m.toLowerCase(), label: m })), { value: 'other', label: f.otherMake }]}
        />
        <Select
          id="qc-year" name="year" label={f.year} value={car.year} onChange={change('year')}
          options={[choose, ...YEARS.map((y) => ({ value: y, label: y })), { value: 'unknown', label: f.unknownYear }]}
        />
        <Select
          id="qc-fuel" name="fuel" label={f.fuel} value={car.fuel} onChange={change('fuel')}
          options={[choose, ...FUELS.map((k) => ({ value: k, label: f.fuels[k] }))]}
        />
      </div>
      <div className="qc__out" aria-live="polite">
        {v ? (
          <>
            <p className="qc__word"><Status tone={v.tone}>{w.verdict[v.word]}</Status></p>
            <p className="qc__text">{w.verdict[v.text]}</p>
            {v.next ? <p className="qc__more">{w.verdict.next}</p> : null}
          </>
        ) : null}
      </div>
      <Actions>
        {/* The quick check leads while ordering is closed; once it opens, #get's "Buy BYKI OBD" leads and this
            button is the outline (key screen home.html: data-primary-in="closed soldout paused"). */}
        <Button type="submit" variant={open ? 'secondary' : 'primary'} yieldTo={!open}>{label}</Button>
      </Actions>
    </form>
  );
}

export default function Home() {
  const { lang } = usePage();
  const w = useWords('home');
  const s = useWords('site');
  const action = useAction();

  return (
    <>
      {/* 1. The hero: claim, conditions, action, over the owner's photo (DIRECTION section 2). */}
      <HomeHero image={heroHand} narrow={heroHandNarrow} alt={w.hero.alt} labelledBy="hero-h">
        <h1 className="t-hero mhero__title" id="hero-h" lang="ms"><LitLine title={w.hero.title} lit={w.hero.lit} /></h1>
        {w.hero.lead ? <p className="t-lead mhero__lead">{keepHyphens(w.hero.lead)}</p> : null}
        <Text as="p" className="t-note mhero__req" text={w.hero.req} />
        <Actions stack className="mhero__actions">
          <ButtonLink to={action.to}>{action.label}</ButtonLink>
          {demoOn() ? <ButtonLink to="/demo" variant="secondary">{s.actions.demo}</ButtonLink> : null}
        </Actions>
      </HomeHero>

      {/* 2. #why (mist): two halves of equal weight. The words (the H2, its line and the four systems a check
          covers, as HTML: the phone's rows are the same four) are centred against the one phone, which stands
          centred in its own half. On phones one column: the words, the systems, then the phone. */}
      <Chapter id="why" surface="mist" end labelledBy="why-h" data-from="hero">
        <div className="why">
          <div className="why__text">
            <h2 id="why-h">{w.why.title}</h2>
            <Text as="p" className="t-lead" text={w.why.text} />
            {w.why.pins ? <ul className="why__pins">{w.why.pins.split(' · ').map((p) => <li key={p}>{p}</li>)}</ul> : null}
          </div>
          <PhoneFrame className="why__phone" screen={lang === 'ms' ? screenMs : screenEn} alt={w.why.screen} size="md" />
        </div>
      </Chapter>

      {/* 3. The story (paper): three cards, each a kicker of the method (English on both versions until the owner
          approves the Malay, 03b §3), one line and its proof. Below 1024 px the cards scroll sideways inside their
          row (keyboard reachable), never the page. The section's heading is the site's How it works label, for
          screen readers only (the kickers are its H3s; nothing new to read on screen). */}
      <Chapter surface="paper" end className="story" labelledBy="story-h" data-from="mist">
        <h2 className="u-sr" id="story-h">{s.pages['how-it-works']}</h2>
        <div className="story__rail" role="group" aria-labelledby="story-h" tabIndex={0}>
          <ol className="story__cols">
            {w.story.map((c, i) => (
              <li key={STORY[i]} className="story__col mist" id={STORY[i]}>
                <h3 className="t-sub" lang="en">{c.title}</h3>
                <Text as="p" className="u-t2" text={c.text} />
                <div className="story__fig">
                  {i === 0 ? <Connector title={c.port} /> : null}
                  {i === 1 ? <Teaser extract="scan" /> : null}
                  {i === 2 ? <><Teaser extract="understand" />{c.limit ? <Limit className="code__limit">{c.limit}</Limit> : null}</> : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Chapter>

      {/* 4. Ask a mechanic: the page's one band; its line is the section's H2 at the H2 role's size (long: the
          head step, DIRECTION 1.3), in both languages (the Malay line is ruling 15's sentence in the same element,
          C16). The aside is the app's Ask a mechanic screen in the one phone family (a design image, C23), centred
          in its half with the words centred against it, wholly inside the band (rule T1). */}
      <Band
        line={w.ask.line} lineAs="h2" lineId="ask-h" long labelledBy="ask-h" data-from="paper"
        aside={<PhoneFrame className="ask__phone" screen={lang === 'ms' ? askMs : askEn} alt={w.ask.screen} size="md" />}
      >
        <h3 className="t-sub">{keepHyphens(w.ask.title)}</h3>
        <Text as="p" text={w.ask.text} />
      </Band>

      {/* 5. Will it work (mist): the question, the honest rule, the old site's guide link (03 §5.2 keeps
          home.start.link, ruling 4) and the quick check. */}
      <Chapter id="fits" surface="mist" end labelledBy="fits-h" data-from="band">
        <Ledger
          a={(
            <div className="flow">
              <h2 id="fits-h">{keepHyphens(w.fit.title)}</h2>
              <Text as="p" className="t-lead" text={w.fit.text} />
              <p><Link className="link link--standalone" to="/guide">{w.fit.guide}</Link></p>
            </div>
          )}
          b={<QuickCheck w={w.fit} label={s.actions.compatibility} open={action.open} />}
        />
      </Chapter>

      {/* 6. Buy (studio): SYSTEM's purchase section in every commerce state (02 §9.10; C29 until the store opens),
          with the two limits inside it in every state (C51, amending C19). */}
      <Chapter id="get" surface="studio" end data-aside="" data-from="mist">
        <BuyModule variant="compact" />
      </Chapter>

      <NextBar />
    </>
  );
}
