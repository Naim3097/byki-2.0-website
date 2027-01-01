// OBD2 as the standards publish it (SAE J1962, J1979, J2012; ISO 9141-2, 14230-4, 15765-4). Owner: the obd2 builder.
// Numbers and names of standards only. The words that explain them are in src/content/{en,ms}/obd2.js.
// From 772ca36 src/data/obd2.js, with three changes: the services' "In BYKI" column follows the Q8 gate (03 §5.2;
// 03b §6.8); the standard titles of the common codes moved to ./obd2-codes.json, which the decoder loads on first
// use (07 §14), and the picker's four examples keep their titles here, so the first view renders without it; the
// always-wired pins (4, 5, 16) went, as the drawing lights only a protocol's pins and the words name those three.

/** The five protocols an OBD2 car may use, and the pins each one uses. */
export const protocols = [
  { id: 'can', name: 'CAN', standard: 'ISO 15765-4', pins: [6, 14] },
  { id: 'kwp', name: 'KWP2000', standard: 'ISO 14230-4', pins: [7, 15] },
  { id: 'iso', name: 'ISO 9141-2', standard: 'ISO 9141-2', pins: [7, 15] },
  { id: 'pwm', name: 'J1850 PWM', standard: 'SAE J1850', pins: [2, 10] },
  { id: 'vpw', name: 'J1850 VPW', standard: 'SAE J1850', pins: [2] },
];

/**
 * The ten OBD2 services, and whether the BYKI app uses each: true (Yes), false (No), null (nothing stated).
 * The owner's compatibility file (1 January 2027, block 9, "What BYKI asks your car") lists 01, 02, 03, 04, 07 and
 * 0A, so 02 Freeze frame is Yes and 09 Vehicle information (the VIN, dropped from "What BYKI can read") is No.
 */
export const services = [
  ['01', true], ['02', true], ['03', true], ['04', true], ['05', false],
  ['06', false], ['07', true], ['08', false], ['09', false], ['0A', true],
];

/** The live readings drivers use most: the standard number (PID) and the unit. */
export const readings = [
  ['05', '°C'], ['0C', 'rpm'], ['0D', 'km/h'], ['04', '%'], ['11', '%'], ['06', '%'], ['07', '%'], ['0B', 'kPa'],
  ['0F', '°C'], ['10', 'g/s'], ['0E', '°'], ['42', 'V'], ['2F', '%'], ['1F', 's'], ['33', 'kPa'], ['46', '°C'],
];

/**
 * The code picker (02 §3; 03 §4.1): four examples and their standard titles, as SAE J2012 words them
 * (English in every market; the page sets lang="en" on them, 04 §6.11). The first is shown on load.
 */
export const examples = [
  ['P0171', 'System Too Lean (Bank 1)'],
  ['P0300', 'Random/Multiple Cylinder Misfire Detected'],
  ['P0420', 'Catalyst System Efficiency Below Threshold (Bank 1)'],
  ['U0100', 'Lost Communication With ECM/PCM "A"'],
];

/** The codes the BYKI demo explains at its step "understand" (04 §5.7). Other codes link to the demo's start. */
export const demoCodes = ['P0171', 'P0300'];

let loading = null;

/**
 * The standard titles of the 28 codes drivers meet most (./obd2-codes.json, as SAE J2012 words them), loaded
 * once, on first use (07 §14). Resolves to { code: title }. A failed load can be tried again.
 */
export function loadTitles() {
  if (!loading) {
    loading = import('./obd2-codes.json')
      .then((m) => (m.default && typeof m.default === 'object' ? m.default : {}))
      .catch((err) => {
        loading = null;
        throw err;
      });
  }
  return loading;
}

/** Whether a code's meaning is set by the standard or by the car's manufacturer. */
function standardCode(system, second, third) {
  if (second === '0') return true;
  if (second === '1') return false;
  if (second === '2') return system === 'P';
  if (system === 'P') return !'0123'.includes(third);
  return true;
}

/**
 * A fault code, taken apart. Null when the text is not a code.
 * area: 'powertrain' or 'network' when the standard names the third character's area, otherwise null.
 */
export function readCode(text) {
  const code = String(text || '').trim().toUpperCase();
  if (!/^[PBCU][0-3][0-9A-F]{3}$/.test(code)) return null;
  const [system, second, third] = code;
  const standard = standardCode(system, second, third);
  let area = null;
  if (standard && system === 'P') area = 'powertrain';
  if (standard && system === 'U' && second === '0') area = 'network';
  return { code, system, second, third, last: code.slice(3), standard, area };
}
