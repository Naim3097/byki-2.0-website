// The checker's rules (03b §6.3), kept pure so node --test can check them (verdict.test.js).
// Owner: the compatibility builder.
//
// The answers live in the query string (03 §1.4): make, model, year, fuel, origin, for example
// /compatibility?make=perodua&year=2016&fuel=petrol&origin=new. Home's quick check sends make, year and fuel the
// same way. Anything that is not one of the form's own values is dropped, so a hand-made address can never put
// a string the form does not have on the page.

/** The year options, newest first (03b §6.3: 1995 to 2027, then "I don't know"). */
export const FIRST_YEAR = 1995;
export const LAST_YEAR = 2027;
export const YEARS = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => String(LAST_YEAR - i));

/**
 * The owner's compatibility file (1 January 2027): petrol, diesel and hybrid cars that support OBD2 work (a hybrid:
 * the engine only); fully electric cars do not. A plug-in hybrid is a hybrid here: it has an engine and supports
 * OBD2. An old address with fuel=phev reads as hybrid (readAnswers).
 */
export const FUELS = ['petrol', 'diesel', 'hybrid', 'ev'];
export const ORIGINS = ['new', 'recond', 'unsure'];

/**
 * 03b §6.3: Perodua and Proton first, then the other makes in name order, then "Other make". The makes are the 24 of
 * the BYKI app's car list (the owner's compatibility file, 1 January 2027, block 6). The make does not change a
 * verdict: BYKI reads the standard OBD2 system, so fuel and year decide it, and only the owner's tested cars
 * (src/data/tested-cars.js) ever name a make. Home's quick check lists the same names (home.js fit.form.makes), and
 * its value is the name in lower case, so each id here is its name in lower case.
 */
export const FIRST_MAKES = [
  { id: 'perodua', name: 'Perodua' },
  { id: 'proton', name: 'Proton' },
  { id: 'audi', name: 'Audi' },
  { id: 'bmw', name: 'BMW' },
  { id: 'byd', name: 'BYD' },
  { id: 'chery', name: 'Chery' },
  { id: 'ford', name: 'Ford' },
  { id: 'gwm', name: 'GWM' },
  { id: 'honda', name: 'Honda' },
  { id: 'hyundai', name: 'Hyundai' },
  { id: 'isuzu', name: 'Isuzu' },
  { id: 'kia', name: 'Kia' },
  { id: 'lexus', name: 'Lexus' },
  { id: 'mazda', name: 'Mazda' },
  { id: 'mercedes-benz', name: 'Mercedes-Benz' },
  { id: 'mini', name: 'MINI' },
  { id: 'mitsubishi', name: 'Mitsubishi' },
  { id: 'nissan', name: 'Nissan' },
  { id: 'peugeot', name: 'Peugeot' },
  { id: 'subaru', name: 'Subaru' },
  { id: 'suzuki', name: 'Suzuki' },
  { id: 'toyota', name: 'Toyota' },
  { id: 'volkswagen', name: 'Volkswagen' },
  { id: 'volvo', name: 'Volvo' },
];

/**
 * The year from which many cars support OBD2 through the earlier protocols (KWP2000, ISO 9141-2, J1850), which BYKI
 * also supports (the owner's file, block 2: "Car made between about 2000 and 2008"). Before it, a car may be older
 * than OBD2. From data.expectedFrom (2008), cars are the most likely to support OBD2.
 */
export const EARLIER_FROM = 2000;

export const EMPTY = { make: '', model: '', year: '', fuel: '', origin: '' };

const SLUG = /^[a-z0-9][a-z0-9-]{0,39}$/;

/** The answers in a query string, each one checked against the form's own values. */
export function readAnswers(search) {
  const q = new URLSearchParams(search ?? '');
  const get = (key) => String(q.get(key) ?? '').trim().toLowerCase();
  const make = get('make');
  const model = get('model');
  const year = get('year');
  const fuel = get('fuel') === 'phev' ? 'hybrid' : get('fuel');
  const origin = get('origin');
  return {
    make: SLUG.test(make) ? make : '',
    model: SLUG.test(model) ? model : '',
    year: year === 'unknown' || YEARS.includes(year) ? year : '',
    fuel: FUELS.includes(fuel) ? fuel : '',
    origin: ORIGINS.includes(origin) ? origin : '',
  };
}

/** The query string for some answers (empty answers are left out), with no leading "?". */
export function answersQuery(a) {
  const q = new URLSearchParams();
  for (const key of ['make', 'model', 'year', 'fuel', 'origin']) if (a?.[key]) q.set(key, a[key]);
  return q.toString();
}

/** True when any answer is given. */
export const anyAnswer = (a) => Boolean(a && (a.make || a.model || a.year || a.fuel || a.origin));

/** The makes to list: FIRST_MAKES, then the data's own makes in name order (never twice). */
export function makesFrom(data) {
  const seen = new Set([...FIRST_MAKES.map((m) => m.id), 'other']);
  const extra = [];
  for (const m of data?.makes ?? []) {
    if (!m || !SLUG.test(String(m.id)) || typeof m.name !== 'string' || !m.name.trim() || seen.has(m.id)) continue;
    seen.add(m.id);
    extra.push({ id: m.id, name: m.name.trim() });
  }
  extra.sort((a, b) => a.name.localeCompare(b.name));
  return [...FIRST_MAKES, ...extra];
}

/** The data's models for a make (none at launch: the page then leaves the Model question out). */
export function modelsFor(make, data) {
  const list = make && make !== 'other' ? data?.models?.[make] : null;
  return Array.isArray(list) ? list.filter((m) => m && SLUG.test(String(m.id)) && typeof m.name === 'string' && m.id !== 'other') : [];
}

/**
 * The answers fitted to the lists the form shows: a make the lists do not have becomes "Other make", and a
 * model is kept only when its make has models in the data. Before the data has loaded, `data` is null and
 * only FIRST_MAKES and "Other make" are known.
 */
export function settle(a, data) {
  const makes = makesFrom(data);
  const make = !a.make ? '' : a.make === 'other' || makes.some((m) => m.id === a.make) ? a.make : 'other';
  const models = modelsFor(make, data);
  const model = a.model && (a.model === 'other' ? models.length > 0 : models.some((m) => m.id === a.model)) ? a.model : '';
  return { ...a, make, model };
}

/** True for the fuels BYKI supports: every one but fully electric. */
export const supported = (fuel) => Boolean(fuel) && fuel !== 'ev';

/** What the form still needs: the fuel always; the year for a car of a supported fuel (the key screen's two errors). */
export function missing(a) {
  return { fuel: !a.fuel, year: supported(a.fuel) && !a.year };
}

/** The tested-cars entry for this car, if any (03b §6.3 rule 2: make, model, year range; any supported fuel). */
export function testedMatch(a, data) {
  if (!supported(a.fuel) || !a.make || a.make === 'other' || !a.model || a.model === 'other' || !YEARS.includes(a.year)) return null;
  const y = Number(a.year);
  return (data?.tested ?? []).find((t) => t && t.make === a.make && t.model === a.model
    && Number.isFinite(Number(t.from)) && Number.isFinite(Number(t.to)) && y >= Number(t.from) && y <= Number(t.to)
    && typeof t.date === 'string') ?? null;
}

/**
 * The verdict (the owner's compatibility file, 1 January 2027: BYKI works with cars that support OBD2 and have the
 * standard 16-pin port), the first match winning:
 * 1. Not supported: a fully electric car;
 * 2. Tested: an entry in the tested cars matches;
 * 3. Check with us first ('ask'): a model the data marks; an unknown year; a year before data.expectedFrom: a recond
 *    import (Japan required OBD2 from about 2008), a car from EARLIER_FROM on (the earlier protocols), or an older
 *    one (it may be older than OBD2, or use only its maker's protocol);
 * 4. Expected to work: data.expectedFrom or later, nothing in the data against it.
 * Petrol, diesel and hybrid cars are decided the same way; the page adds the hybrid line (the engine only).
 * Returns null while the answers cannot decide (no fuel, or a supported fuel without its year), and when the
 * data has no usable threshold.
 * kind: 'tested' | 'expected' | 'ask' | 'no'; reason picks the words; track is the analytics value.
 */
export function verdictFor(a, data) {
  if (!a?.fuel) return null;
  if (!supported(a.fuel)) return { kind: 'no', reason: 'ev', track: 'not_supported' };
  const entry = testedMatch(a, data);
  if (entry) return { kind: 'tested', reason: 'tested', track: 'tested', entry };
  if (!a.year) return null;
  if (modelsFor(a.make, data).some((m) => m.id === a.model && m.notTested === true)) return { kind: 'ask', reason: 'model', track: 'ask_first' };
  if (a.year === 'unknown') return { kind: 'ask', reason: 'unknown', track: 'ask_first' };
  const from = Number(data?.expectedFrom);
  if (!Number.isInteger(from)) return null;
  const year = Number(a.year);
  if (year >= from) return { kind: 'expected', reason: 'expected', track: 'expected' };
  if (a.origin === 'recond') return { kind: 'ask', reason: 'recond', track: 'ask_first' };
  return { kind: 'ask', reason: year >= EARLIER_FROM ? 'older' : 'oldest', track: 'ask_first' };
}
