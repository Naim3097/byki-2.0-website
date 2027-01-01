// The checker's verdict (03b §6.3; 02 §12: "the verdict as one row, a dot and a word, with reasons; pins 4, 5
// and 16 lit beside it"). Owner: the compatibility builder. The page's one stage section after the opening.
// Its own chunk: data.js loads it with the checker data on first use (07 §14).
// - Dots: Tested green (resolved), Expected to work neutral, Check with us first amber, Not supported hollow; never red.
// - Every verdict but Not supported shows the port drawing with its pins lit (M2, once; the key screen).
// - Tested and Expected carry the buy action for the store's state (03 §1.3; order.js). Until the store opens that
//   action leads to the BYKI Community (ruling C29); in early access, to the code form on /adapter#order (ruling
//   C30). It is never offered for Not supported, and Check with us first offers only the demo. Every demo button shows only
//   while the owner's Demo switch is on (src/lib/demo.js). No small print and no caption under the drawing (R3, the
//   owner's item 4, 1 January 2027): the verdict's own line says what was and was not tested.
// - The words come first, for reading order; the drawing shows above them on phones and beside their top from
//   1024 px (compatibility.css), never at the foot of the section, so the lit pins stay out of the view that
//   holds the #port photo below (ruling C22).
// - Every line is a words line; an empty fact or a missing value hides its line (03b §4.1 rule 2). A hybrid's verdict
//   adds the hybrid line (cars.hybrid: BYKI reads the engine, not the hybrid battery system).
import { useEffect } from 'react';
import { Connector } from '../../components/Connector.jsx';
import { StateHeading } from '../../components/Rows.jsx';
import { Actions, ButtonLink } from '../../components/Button.jsx';
import { Notice } from '../../components/Form.jsx';
import { Text, fill } from '../../components/Text.jsx';
import { navigate } from '../../router/index.jsx';
import { demoOn } from '../../lib/demo.js';
import { orderFor } from './order.js';

const TONES = { tested: 'ok', expected: undefined, ask: 'warn', no: 'none' };

const plainClick = (e) => !(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);

/**
 * A link to a section of this page that keeps the answers in the address: a plain "#id" link without
 * script; with it, the router's fragment navigation, which scrolls to the section and focuses its heading.
 */
export function HashLink({ to, className = 'link link--standalone', children }) {
  return (
    <a
      className={className}
      href={`#${to}`}
      onClick={(e) => {
        if (!plainClick(e)) return;
        e.preventDefault();
        navigate(`${window.location.pathname}${window.location.search}#${to}`);
      }}
    >
      {children}
    </a>
  );
}

const DATE = { en: 'en-GB', ms: 'ms-MY' };

/** A tested-cars date ("2027-01-15") as "15 January 2027" / "15 Januari 2027". */
export function testDate(iso, lang) {
  const at = Date.parse(`${iso}T00:00:00Z`);
  if (Number.isNaN(at)) return null;
  return new Intl.DateTimeFormat(DATE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(at);
}

/**
 * Props: verdict (from verdictFor), answers, car ("2016 Perodua Myvi" or ""), carLine (the line above the
 * heading), store ({ state, opensAt, earlyAt }, data.js storeFrom), contact (true when a way to ask us is set),
 * words (this page's verdict words), site (site words), lang, onShown (called after every render: the page
 * scrolls to the verdict or focuses its heading when it has asked for that).
 */
export function Verdict({ verdict, answers, car, carLine, store, contact, words: v, site: s, lang, onShown }) {
  useEffect(() => { onShown?.(); });
  const works = verdict.kind === 'tested' || verdict.kind === 'expected';
  const proof = verdict.kind !== 'no';
  const open = store.state === 'open'; // the refund line (03b §6.3 item 3): open only
  const order = works ? orderFor(store, { ...v.order, buy: s.actions.buy }, lang) : null;
  const why = fill(v.why[verdict.reason], {
    year: answers.year,
    car,
    date: verdict.entry ? testDate(verdict.entry.date, lang) : null,
  });

  return (
    <section className="verdict stage" id="result" aria-labelledby="verdict-h">
      <div className="wrap">
        <div className="grid verdict__grid">
          <div className="verdict__words">
            {carLine ? <p className="verdict__car">{carLine}</p> : null}
            <StateHeading as="h2" tone={TONES[verdict.kind]} className="t-head verdict__h" id="verdict-h" tabIndex={-1}>
              {v.words[verdict.kind]}
            </StateHeading>
            {why ? <p className="verdict__why">{why}</p> : null}

            <div className="verdict__lines">
              {verdict.kind === 'ask' && contact ? <p><HashLink to="help" className="link">{v.askFirst}</HashLink></p> : null}
              {verdict.kind === 'no' ? <p>{v.noNext}</p> : null}
              {answers.fuel === 'hybrid' && verdict.kind !== 'no' ? <Text as="p" text={v.hybrid} /> : null}
              <Text as="p" text={v.phone} />
              {open && verdict.kind !== 'no' ? <Text as="p" text={v.order.refund} /> : null}
            </div>

            {order ? (
              <div className="verdict__actions" data-store={store.state}>
                {order.lines.length ? <Notice tone={null} role={null} className="verdict__notice">{order.lines.join(' ')}</Notice> : null}
                <Actions className="verdict__btns">
                  <ButtonLink to={order.to} yieldTo>{order.label}</ButtonLink>
                  {demoOn() ? <ButtonLink to="/demo" variant="secondary">{s.actions.demo}</ButtonLink> : null}
                </Actions>
              </div>
            ) : null}
            {verdict.kind === 'ask' && demoOn() ? (
              <div className="verdict__actions">
                <Actions>
                  <ButtonLink to="/demo" variant="secondary">{s.actions.demo}</ButtonLink>
                </Actions>
              </div>
            ) : null}

            <p className="links verdict__links">
              <HashLink to="port">{v.links.port}</HashLink>
              {contact ? <HashLink to="help">{v.links.ask}</HashLink> : null}
              <HashLink to="check">{v.links.change}</HashLink>
            </p>
            {verdict.kind === 'tested' ? <p className="verdict__small">{v.testedNote}</p> : null}
          </div>
          {proof ? <Connector title={v.proof.title} className="verdict__proof" /> : null}
        </div>
      </div>
    </section>
  );
}
