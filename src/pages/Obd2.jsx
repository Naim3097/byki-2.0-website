// /obd2 and /ms/obd2: the OBD2 standard explained for drivers, for any scanner. "The reference" (03 §1.1 row 8;
// 03b §6.8; 02 §12.2). The main search entry. Owner: the obd2 builder.
//
// Sections, with the anchors 03 §1.4 keeps: the head (H1 and lead), "On this page", #what, #socket (the port
// drawing and the protocol picker, the protocol table, then the checker link, 03 §4.8), #codes (the one stage
// chapter: the decoded code in corner marks with the code picker, the kinds of fault code), #light (the generated
// check-engine figure, ruling C22), #services, #readings, #tests (the standard's general explanation; the app
// link stays out while Q8 gates IM Readiness and Freeze Frame, 03b §5 row 11), #words.
// - Paper with one stage chapter, #codes (02 §12.2). No band, no buy module (03 §4.8), no motion: the port
//   drawing is simply lit.
// - "On this page" sits under the lead on phones, not sticky; from 1024 px it has its own column and is sticky
//   (03 §2.6). The sections and the head take the rest of the row.
// - One lit object per view: the lit pins in #socket, the corner marks in #codes, the amber lamp in #light.
// - Tables are real tables with hairline rows (.ledger). The readings table needs more room than a phone has:
//   below 768 px each reading stacks, its PID and name as the row head over label-and-value pairs (02 §9.8,
//   00 §12: no sideways tables on phones).
// - A value whose fact is empty is left out (the idle range waits for request obd2-001). Service 09's "In BYKI"
//   says "If the car reports it" (the VIN; R3), never a blank cell.
import '../styles/pages/obd2.css';
import { Fragment } from 'react';
import { PageHead } from '../components/Sections.jsx';
import { OnThisPage } from '../components/Chapters.jsx';
import { Spec } from '../components/Spec.jsx';
import { Picture } from '../components/Picture.jsx';
import { Status } from '../components/Rows.jsx';
import { Link } from '../components/Link.jsx';
import { useWords } from '../content/index.js';
import { protocols, readings, services } from '../data/obd2.js';
import lamp from '../assets/img/obd2/obd2-check-engine-light.js';
import { Socket } from './obd2/Socket.jsx';
import { Decoder } from './obd2/Decoder.jsx';

const IDS = ['what', 'socket', 'codes', 'light', 'services', 'readings', 'tests', 'words'];
/** #light: about half the column beside the facts from 1024 px; below, the column up to 800 px (manifest §1.8). */
const LAMP_SIZES = '(min-width: 64rem) 31rem, (min-width: 889px) 800px, 90vw';

const pairs = (list) => list.map(([k, v]) => ({ k, v }));

/** Each word unbroken; a line may still break between words: "ISO / 15765-4", never "ISO 15765- / 4". */
function Unbroken({ text }) {
  return String(text).split(' ').map((word, i) => (
    <Fragment key={i}>{i ? ' ' : null}<span className="doc__nowrap">{word}</span></Fragment>
  ));
}

function Cols({ cols }) {
  return (
    <thead>
      <tr>{cols.map((c) => <th scope="col" key={c}>{c}</th>)}</tr>
    </thead>
  );
}

/** A readings cell. On phones its column's name shows above the value (aria-hidden: the heading names it). */
function Cell({ label, className, children }) {
  return (
    <td role="cell" className={className}>
      {children ? <><span className="doc__lbl" aria-hidden="true">{label}</span>{children}</> : null}
    </td>
  );
}

function Section({ id, title, className = 'doc__sec', children }) {
  return (
    <section id={id} className={`${className} flow`} aria-labelledby={`${id}-h`}>
      <h2 className="t-head" id={`${id}-h`}>{title}</h2>
      {children}
    </section>
  );
}

export default function Obd2() {
  const w = useWords('obd2');
  const s = useWords('site');
  const nav = IDS.map((id) => ({ id, label: w[id].nav }));
  const rc = w.readings.cols;

  return (
    <div className="doc wrap">
      <PageHead className="doc__head" titleClassName="t-page" title={w.head.h} lead={w.head.lead} />
      <OnThisPage className="doc__nav" items={nav} label={s.chrome.onThisPage} />

      <div className="doc__body">
        <Section id="what" title={w.what.h}>
          {w.what.texts.map((text) => <p key={text}>{text}</p>)}
          <Spec rows={pairs(w.what.facts)} />
        </Section>

        <Section id="socket" title={w.socket.h}>
          <p>{w.socket.text}</p>
          <Socket w={w.socket} />
          <p>{w.socket.after}</p>
          <h3 className="t-sub doc__sub" id="protocols-h">{w.socket.tableH}</h3>
          <table className="ledger doc__table" aria-labelledby="protocols-h">
            <Cols cols={w.socket.cols} />
            <tbody>
              {protocols.map((p) => (
                <tr key={p.id}>
                  <th scope="row"><Unbroken text={p.name} /></th>
                  <td><Unbroken text={p.standard} /></td>
                  <td className="doc__nowrap">{p.pins.join(', ')}</td>
                  <td>{w.socket.protocols[p.id][1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>{w.socket.byki}</p>
          <p className="doc__next">
            <Link className="link link--standalone" to="/compatibility">{s.actions.compatibility}</Link>
          </p>
        </Section>

        {/* The one stage chapter: the decoded code in corner marks, with the code picker. */}
        <Section id="codes" title={w.codes.h} className="doc__stage stage">
          <p>{w.codes.text}</p>
          <Decoder t={w.decoder} />
          <h3 className="t-sub doc__sub">{w.codes.kindsH}</h3>
          <Spec rows={pairs(w.codes.facts)} />
          <p>{w.codes.after}</p>
        </Section>

        <Section id="light" title={w.light.h}>
          <div className="lamp">
            <div className="lamp__fig">
              <Picture image={lamp} alt={w.light.alt} sizes={LAMP_SIZES} imgClassName="lamp__img" />
            </div>
            <Spec className="lamp__facts" rows={pairs(w.light.facts)} />
          </div>
          <p>{w.light.after}</p>
        </Section>

        <Section id="services" title={w.services.h}>
          <p>{w.services.text}</p>
          <table className="ledger doc__table" aria-labelledby="services-h">
            <Cols cols={w.services.cols} />
            <tbody>
              {services.map(([no, used]) => (
                <tr key={no}>
                  <td>{no}</td>
                  <th scope="row">{w.services.rows[no][0]}</th>
                  <td className="doc__desc">{w.services.rows[no][1]}</td>
                  {used === null ? <td className="doc__desc">{w.services.unknown}</td> : (
                    <td><Status tone={used ? 'ok' : 'none'}>{used ? w.services.yes : w.services.no}</Status></td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        <Section id="readings" title={w.readings.h}>
          <p>{w.readings.text}</p>
          {/* A table from 768 px; below, each reading stacks (obd2.css). The roles keep it a table for assistive
              technology when its display changes; the column headings name the cells, so the visible labels are
              hidden from it. */}
          <table className="ledger doc__table doc__table--wide doc__stack" role="table" aria-labelledby="readings-h">
            <thead role="rowgroup">
              <tr role="row">{rc.map((c) => <th scope="col" role="columnheader" key={c}>{c}</th>)}</tr>
            </thead>
            <tbody role="rowgroup">
              {readings.map(([pid, unit]) => {
                const [name, desc, typical] = w.readings.rows[pid];
                return (
                  <tr key={pid} role="row">
                    <td role="cell">{pid}</td>
                    <th scope="row" role="rowheader">{name}</th>
                    <Cell label={rc[2]}>{w.readings.units[unit] || unit}</Cell>
                    <Cell label={rc[3]} className="doc__desc">{desc}</Cell>
                    <Cell label={rc[4]}>{typical}</Cell>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="sec__note">{w.readings.note}</p>
        </Section>

        <Section id="tests" title={w.tests.h}>
          <p>{w.tests.text}</p>
          <Spec rows={pairs(w.tests.monitors)} />
          <p>{w.tests.after}</p>
          <h3 className="t-sub doc__sub">{w.tests.frameH}</h3>
          <p>{w.tests.frameText}</p>
        </Section>

        <Section id="words" title={w.words.h}>
          <Spec rows={pairs(w.words.items)} />
        </Section>
      </div>
    </div>
  );
}
