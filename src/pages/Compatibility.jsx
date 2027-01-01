// /compatibility and /ms/compatibility: "The checker" (03b §6.3; 03 §4.4; 02 §12.2; key screen
// direction/final/compatibility.html). Owner: the compatibility builder.
// Sections and ids (03 §1.4; ruling C7): the opening on the stage, #check (the checker; #engine is its fuel
// question), #result (the verdict, on the stage, once there is one), then the owner's compatibility file (1 January
// 2027) in its order: #guide (what to expect), the three steps #port, #vehicles and #year, #makes (the app's car list), #phone, #reads,
// #protocols, #limits (what BYKI does not support), #questions, and #help only when a contact is set. The
// tested-cars list (03b §6.3 row 6) stays out while it is empty.
// - Visual pass (31 December; DIRECTION rule T): the checker is on the stage with the opening and the verdict, so
//   the tool reads as one dark space, a verdict appears in it without a change of surface, and the page changes
//   surface once: #port starts in the stage's black and eases into paper (data-from="stage", the long ramp). The
//   checker was on paper, which made three hard flips once a verdict showed.
// - The answers live in the query string (03 §1.4), so a result can be shared; the canonical URL drops it.
//   The server page has no answers: the form fills and the verdict shows after hydration (07 §4.8), below the
//   fold, so nothing above it moves. A visit inside the site (a link, Back or Forward) starts from the address.
// - The checker data (src/data/tested-cars.js) and the verdict's view (with the port drawing) are their own
//   chunks, loaded on first use: a pointer or focus on the form, a submit, or answers in the address (07 §14).
// - Nothing the visitor chooses is saved or sent. The only event is compatibility_check with the verdict's
//   kind, never the make, model, year or fuel (03b §6.3; see the builder's report).
// - Pictures: the kit's sedan opens the page (decorative, the page's one priority image); #port carries the
//   generated port photo, lazy, below the verdict. No caption and no note under the form (R3, the owner's item 4,
//   1 January 2027: his own example was this photo's "Illustration" caption).
// - The header action would point at this page (03 §2.4): compatibility.css hides it here until the header
//   does so itself (request compatibility-002).
import '../styles/pages/compatibility.css';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, navigate } from '../router/index.jsx';
import { useWords } from '../content/index.js';
import { usePage } from '../lib/page.js';
import { useHydrated } from '../lib/hydrated.js';
import { track } from '../lib/track.js';
import { site as siteConfig, whatsappLink } from '../site.config.js';
import { Picture } from '../components/Picture.jsx';
import { Chapter, Ledger } from '../components/Sections.jsx';
import { Field, ErrorSummary } from '../components/Form.jsx';
import { Actions, Button } from '../components/Button.jsx';
import { Rows, Row } from '../components/Rows.jsx';
import { Spec } from '../components/Spec.jsx';
import { Questions } from '../components/Questions.jsx';
import { Link, ExternalLink } from '../components/Link.jsx';
import { Text, fill } from '../components/Text.jsx';
import sedan from '../assets/img/shared/sedan.js';
import portPhoto from '../assets/img/compatibility/port-under-dash-rhd.js';
import { Choices } from './compatibility/Choices.jsx';
import { loadChecker, loadedChecker, loadStore, storeGuess } from './compatibility/data.js';
import {
  EMPTY, FUELS, ORIGINS, YEARS, anyAnswer, answersQuery, makesFrom, missing, modelsFor, readAnswers, settle, supported, verdictFor,
} from './compatibility/verdict.js';

/** 06 §3.7: the sedan fills the stage on phones and the right 70% of it from 1024 px. */
const SEDAN_SIZES = '(min-width: 64rem) 70vw, 100vw';
/** The port photo: the right half-column from 1024 px (5 of 12 columns), the text column below. */
const PORT_SIZES = '(min-width: 90rem) 548px, (min-width: 64rem) 38vw, (min-width: 48rem) 88vw, 92vw';

const same = (a, b) => ['make', 'model', 'year', 'fuel', 'origin'].every((k) => (a?.[k] ?? '') === (b?.[k] ?? ''));

/** True when the answers can be decided: a fuel, and the year of a car of a supported fuel. */
const decided = (a) => anyAnswer(a) && !missing(a).fuel && !missing(a).year;

/** True when the browser already decided where the page sits: a fragment in the address, a reload, or a scroll. */
function placedAlready(hash) {
  if (hash && hash !== '#') return true;
  if (window.scrollY > 0) return true;
  const nav = window.performance?.getEntriesByType?.('navigation')?.[0];
  return nav?.type === 'reload' || nav?.type === 'back_forward';
}

/** "2016 Perodua Myvi" in the words' order; the year only when it is known, the make and model only when named. */
function carName(a, data, order) {
  const make = makesFrom(data).find((m) => m.id === a.make)?.name ?? '';
  const model = modelsFor(a.make, data).find((m) => m.id === a.model)?.name ?? '';
  const parts = { year: YEARS.includes(a.year) ? a.year : '', make, model };
  return String(order || 'year make model').split(' ').map((k) => parts[k]).filter(Boolean).join(' ');
}

/**
 * A reference section on paper: its heading and its body. A step ("Step 1.") goes before the title, in the heading
 * and in a quieter tone: the owner's file labels the three steps, and a page head has nothing above its title
 * (decision 2), so the label sits in the line.
 */
function Ref({ id, title, step, children, ...rest }) {
  return (
    <Chapter surface="paper" id={id} labelledBy={id + '-h'} {...rest}>
      <Ledger a={<h2 className="t-head sec__h" id={id + '-h'}>{step ? <><span className="sec__step">{step}.</span> </> : null}{title}</h2>} b={children} />
    </Chapter>
  );
}

/** Hairline rows from a list of lines. */
const lines = (items, by) => <Rows labelledBy={by}>{items.map((t) => <Row key={t} title={t} />)}</Rows>;

export default function Compatibility() {
  const w = useWords('compatibility');
  const s = useWords('site');
  const { lang } = usePage();
  const loc = useLocation();
  const hydrated = useHydrated();
  const f = w.form;

  // A visit after hydration (a link inside the site, or Back and Forward) starts from the address at once,
  // so a verdict whose checker has already loaded is there before the router restores the scroll position.
  // The first page load starts empty, like the server page, and fills in after hydration (07 §4.8).
  const [mountedLate] = useState(hydrated);
  const [checker, setChecker] = useState(loadedChecker); // { data, Verdict } once loaded
  const [failed, setFailed] = useState(false);
  const [answers, setAnswers] = useState(() => (hydrated ? readAnswers(loc.search) : EMPTY)); // the form as the visitor left it
  const [shown, setShown] = useState(() => (hydrated && decided(readAnswers(loc.search)) ? readAnswers(loc.search) : null)); // the answers the verdict is for
  const [errors, setErrors] = useState(null); // { fuel, year } after a submit that was not ready
  const [tries, setTries] = useState(0); // moves focus to the error summary on every failed submit
  const [store, setStore] = useState(storeGuess);
  // Once the verdict shows: 'focus' (a submit, or Home's quick check), 'scroll' (answers in the address on the
  // first load), 'restore' (Back or Forward before the checker had loaded: the stored position, once the
  // verdict is there to hold it).
  const reveal = useRef(undefined);
  if (reveal.current === undefined) {
    reveal.current = null;
    if (hydrated && decided(readAnswers(loc.search))) {
      if (loc.action === 'push' || loc.action === 'replace') reveal.current = 'focus';
      else if (loc.action === 'pop' && !loadedChecker()) reveal.current = 'restore';
    }
  }
  const restoreY = useRef(loc.y ?? 0);
  const mountKey = useRef(loc.key); // the navigation that mounted the page
  const started = useRef(false);

  // First use: the checker and the store's state for the buy action. Neither request carries an answer.
  const prepare = useCallback(() => {
    if (started.current) return;
    started.current = true;
    loadChecker()
      .then((c) => { setChecker(c); setFailed(false); })
      .catch(() => { started.current = false; setFailed(true); });
    loadStore().then(setStore);
  }, []);

  // Answers in the address (a shared result, Home's quick check, or this form's own submit).
  useEffect(() => {
    if (!hydrated) return;
    const a = readAnswers(loc.search);
    if (!anyAnswer(a)) {
      if (loc.action !== 'first') {
        setAnswers(EMPTY);
        setShown(null);
        setErrors(null);
      }
      return;
    }
    prepare();
    setAnswers((prev) => (same(prev, a) ? prev : a));
    if (!decided(a)) {
      setShown(null);
      return;
    }
    setErrors(null);
    setShown((prev) => (same(prev, a) ? prev : a));
    if (mountedLate && loc.key === mountKey.current) return; // decided when the page mounted (above)
    if (loc.action === 'first') reveal.current = placedAlready(loc.hash) ? null : 'scroll';
    else if (loc.action === 'push') reveal.current = 'focus';
    // 'replace' is this form's own submit, which has set reveal already; 'pop' keeps the stored position.
  }, [hydrated, loc.search]); // eslint-disable-line react-hooks/exhaustive-deps

  const data = checker?.data ?? null;
  const VerdictView = checker?.Verdict ?? null;
  const form = settle(answers, data);
  const makes = makesFrom(data);
  const models = modelsFor(form.make, data);
  const answered = shown ? settle(shown, data) : null;
  const verdict = answered && data ? verdictFor(answered, data) : null;

  // The verdict view calls this after each render. After a submit (or Home's quick check) its heading takes
  // focus; from a shared address it scrolls into view; the stage section then starts right under the sticky
  // header (a fragment scroll would leave a band of paper above it). It waits one frame, so it comes after the
  // router's own scroll and focus for the same navigation (Layout).
  const onShown = useCallback(() => {
    const how = reveal.current;
    if (!how) return;
    reveal.current = null;
    window.requestAnimationFrame(() => {
      const section = document.getElementById('result');
      const heading = document.getElementById('verdict-h');
      if (!section || !heading) return;
      if (how === 'restore') {
        window.scrollTo(0, restoreY.current);
        return;
      }
      const hdr = document.querySelector('.hdr')?.getBoundingClientRect().height ?? 0;
      window.scrollTo({ top: Math.max(0, section.getBoundingClientRect().top + window.scrollY - hdr) });
      if (how === 'focus') heading.focus({ preventScroll: true });
    });
  }, []);

  const change = (key) => (value) => {
    setAnswers((a) => {
      const next = { ...a, [key]: value };
      if (key === 'make') next.model = '';
      return next;
    });
    if (errors) {
      setErrors((e) => {
        if (!e) return e;
        const fuel = key === 'fuel' ? value : form.fuel;
        const next = {
          fuel: e.fuel && !(key === 'fuel' && value),
          year: e.year && supported(fuel) && !(key === 'year' && value),
        };
        return next.fuel || next.year ? next : null;
      });
    }
  };
  const fromSelect = (key) => (e) => change(key)(e.target.value);

  const submit = (e) => {
    e.preventDefault();
    prepare();
    loadStore().then(setStore); // at most once a minute: the store may have opened since the page loaded
    const a = settle(answers, data);
    const m = missing(a);
    if (m.fuel || m.year) {
      setErrors(m);
      setTries((n) => n + 1);
      return;
    }
    setErrors(null);
    setShown(a);
    reveal.current = 'focus';
    loadChecker().then(({ data: d }) => {
      const v = verdictFor(settle(a, d), d);
      if (v) track('compatibility_check', { verdict: v.track });
    }).catch(() => {});
    const qs = answersQuery(a);
    navigate(`${loc.pathname}${qs ? `?${qs}` : ''}`, { replace: true, scroll: false });
  };

  const summary = [];
  if (errors?.year) summary.push({ id: 'q-year', text: f.errors.year });
  if (errors?.fuel) summary.push({ id: 'fuel-petrol', text: f.errors.fuel });

  const choose = { value: '', label: f.choose };
  const contact = Boolean(siteConfig.whatsapp || siteConfig.email || siteConfig.phone);
  const car = answered ? carName(answered, data, w.verdict.carOrder) : '';
  const carLine = answered
    ? [car, f.fuels[answered.fuel], answered.origin && answered.origin !== 'unsure' ? f.origins[answered.origin] : '']
      .filter(Boolean).join(' · ')
    : '';
  const ask = contact && siteConfig.whatsapp
    ? whatsappLink((answered && car && fill(w.help.messageCar, { car, fuel: f.fuels[answered.fuel] })) || w.help.message)
    : '';

  return (
    <>
      {/* 1. The opening on the stage: the kit's sedan with its scan line, the question as H1 (02 §12.2). */}
      <section className="opening stage" aria-labelledby="compat-h">
        <Picture image={sedan} alt="" sizes={SEDAN_SIZES} priority className="opening__media" imgClassName="opening__img" />
        <div className="wrap opening__copy">
          <div className="opening__text">
            <h1 className="opening__h" id="compat-h">{w.head.title}</h1>
            <p className="t-lead opening__lead">{w.head.lead}</p>
          </div>
        </div>
      </section>

      {/* 2. The checker, on the stage under the opening: three questions, then one button (03b §6.3). */}
      <section className="checker stage" id="check" aria-labelledby="check-h">
        <div className="wrap">
          <h2 className="u-sr" id="check-h">{f.title}</h2>
          {/* Without JavaScript the form only reloads the page, so it says so first (as the demo does). */}
          <noscript><p className="checker__noscript">{f.noscript}</p></noscript>
          <ErrorSummary heading={f.errors.heading} errors={summary} focusKey={tries} className="checker__errsum" />
          <form
            className="checker__form"
            id="checker"
            action={loc.pathname}
            method="get"
            noValidate
            onSubmit={submit}
            onPointerEnter={prepare}
            onFocus={prepare}
          >
            <div className="checker__qs">
              <fieldset className="q">
                <legend className="q__legend"><span className="q__n" aria-hidden="true">1</span><span>{f.q1}</span></legend>
                <div className="q__fields">
                  <Field
                    as="select" id="q-make" name="make" label={f.make} hint={f.makeNote} value={form.make} onChange={fromSelect('make')}
                    options={[choose, ...makes.map((m) => ({ value: m.id, label: m.name })), { value: 'other', label: f.otherMake }]}
                  />
                  {models.length ? (
                    <Field
                      as="select" id="q-model" name="model" label={f.model} value={form.model} onChange={fromSelect('model')}
                      options={[choose, ...models.map((m) => ({ value: m.id, label: m.name })), { value: 'other', label: f.otherModel }]}
                    />
                  ) : null}
                </div>
              </fieldset>

              <fieldset className="q">
                <legend className="q__legend"><span className="q__n" aria-hidden="true">2</span><span>{f.q2}</span></legend>
                <div className="q__fields">
                  <Field
                    as="select" id="q-year" name="year" label={f.year} value={form.year} onChange={fromSelect('year')}
                    error={errors?.year ? f.errors.year : null}
                    options={[choose, ...YEARS.map((y) => ({ value: y, label: y })), { value: 'unknown', label: f.unknownYear }]}
                  />
                  <Choices
                    name="origin" legend={f.origin} optional className="q__sub" value={form.origin} onChange={change('origin')}
                    options={ORIGINS.map((k) => ({ value: k, label: f.origins[k] }))}
                  />
                </div>
              </fieldset>

              <Choices
                id="engine" name="fuel" className="q" legendClassName="q__legend"
                legend={<><span className="q__n" aria-hidden="true">3</span><span>{f.q3}</span></>}
                hint={f.vehicles} value={form.fuel} onChange={change('fuel')}
                error={errors?.fuel ? f.errors.fuel : null}
                options={FUELS.map((k) => ({ value: k, label: f.fuels[k] }))}
              />
            </div>

            <div className="checker__go">
              <Button type="submit">{f.submit}</Button>
            </div>
            {failed && shown ? <p className="field__error checker__failed" role="alert">{f.errors.load}</p> : null}
          </form>
        </div>
      </section>

      {/* The verdict: once there are answers (03b §6.3). */}
      {verdict && VerdictView ? (
        <VerdictView
          verdict={verdict} answers={answered} car={car} carLine={carLine} store={store} contact={contact}
          words={w.verdict} site={s} lang={lang} onShown={onShown}
        />
      ) : null}

      {/* The reference, in the owner's order: the quick guide, the three steps, the app's makes, the phone, what
          BYKI reads, the protocols, what it does not support and the questions. */}
      <Ref id="guide" title={w.guide.title} data-from="stage"><Spec rows={w.guide.rows} /></Ref>
      <Ref id="port" title={w.port.title} step={w.port.step}>
        <p className="t-lead">{w.port.lead}</p>
        <p className="sec__lead u-t2">{w.port.text}</p>
        <div className="port-photo">
          <Picture image={portPhoto} alt={w.port.alt} sizes={PORT_SIZES} imgClassName="port-photo__img" />
        </div>
      </Ref>
      <Ref id="vehicles" title={w.vehicles.title} step={w.vehicles.step}><Spec rows={w.vehicles.rows} /></Ref>
      <Ref id="year" title={w.year.title} step={w.year.step}>
        <p className="t-lead">{w.year.lead}</p>
        <table className="ledger">
          <thead>
            <tr><th scope="col">{w.year.market}</th><th scope="col">{w.year.since}</th></tr>
          </thead>
          <tbody>
            {w.year.rows.map((r) => <tr key={r.market}><th scope="row">{r.market}</th><td>{r.since}</td></tr>)}
          </tbody>
        </table>
        <p className="sec__lead u-t2">{w.year.text}</p>
      </Ref>
      <Ref id="makes" title={w.makes.title}>
        <p className="t-lead">{w.makes.text}</p>
        <ul className="makes">{makesFrom(null).map((m) => <li className="makes__item" key={m.id}>{m.name}</li>)}</ul>
        <p className="sec__note">{w.makes.note}</p>
      </Ref>
      <Ref id="phone" title={w.phone.title}><Spec rows={w.phone.rows} /></Ref>
      <Ref id="reads" title={w.reads.title}>
        <h3 className="reads__label" id="reads-all">{w.reads.allLabel}</h3>
        {lines(w.reads.all, 'reads-all')}
        <h3 className="reads__label" id="reads-some">{w.reads.someLabel}</h3>
        {lines(w.reads.some, 'reads-some')}
        <p className="sec__note">{w.reads.note}</p>
      </Ref>
      <Ref id="protocols" title={w.protocols.title}>
        <p className="t-lead">{w.protocols.lead}</p>
        <Spec rows={w.protocols.rows} />
        <Text as="p" className="sec__note" text={w.protocols.more} />
      </Ref>
      <Ref id="limits" title={w.limits.title}>{lines(w.limits.items, 'limits-h')}</Ref>
      {/* Native details (02 §9.13); an answer whose fact is empty hides its question. */}
      <Ref id="questions" title={w.faq.title}>
        <Questions items={w.faq.items.filter((it) => it.a).map((it) => ({ id: it.id, q: it.q, a: <Text as="p" text={it.a} /> }))} />
      </Ref>

      {/* 12. Not sure? Only when a way to ask us is set (03b §6.3 row 8). */}
      {contact ? (
        <Chapter surface="paper" id="help" labelledBy="help-h">
          <Ledger
            a={<h2 className="t-head sec__h" id="help-h">{w.help.title}</h2>}
            b={(
              <>
                <p className="t-lead">{w.help.text}</p>
                {ask ? (
                  <Actions className="help__actions">
                    <ExternalLink className="btn btn--secondary" href={ask} event="whatsapp_click" placement="checker_verdict">{w.help.whatsapp}</ExternalLink>
                  </Actions>
                ) : null}
                <p className="links help__links">
                  <Link className="link link--standalone" to="/support">{w.help.support}</Link>
                  <Link className="link link--standalone" to="/obd2">{w.help.obd2}</Link>
                </p>
              </>
            )}
          />
        </Chapter>
      ) : null}
    </>
  );
}
