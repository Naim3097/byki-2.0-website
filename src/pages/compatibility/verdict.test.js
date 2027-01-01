import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  readAnswers, answersQuery, settle, makesFrom, modelsFor, missing, verdictFor, supported, YEARS, EMPTY, FUELS, EARLIER_FROM,
} from './verdict.js';
import * as launch from '../../data/tested-cars.js';
import { facts } from '../../content/facts.js';

const data = {
  expectedFrom: 2008,
  makes: [{ id: 'honda', name: 'Honda again' }, { id: 'haval', name: 'Haval' }, { id: 'perodua', name: 'Perodua again' }, { id: 'other', name: 'Nope' }],
  models: {
    perodua: [{ id: 'myvi', name: 'Myvi' }, { id: 'kancil', name: 'Kancil', notTested: true }],
  },
  tested: [{ make: 'perodua', model: 'myvi', from: 2018, to: 2024, date: '2027-01-15' }],
};
const car = (a) => ({ ...EMPTY, ...a });

test('the launch data says nothing is tested and names no models', () => {
  assert.deepEqual(launch.tested, []);
  assert.deepEqual(launch.makes, []);
  assert.deepEqual(launch.models, {});
  assert.ok(Number.isInteger(launch.expectedFrom));
});

test('the checker\'s year matches the fact cars.expectedFrom that the words print (the owner\'s "about 2008")', () => {
  // Two copies, so the checker's chunk does not load facts.js: the owner changes both together.
  assert.equal(String(launch.expectedFrom), facts['cars.expectedFrom'].en);
  assert.equal(facts['cars.expectedFrom'].en, facts['cars.expectedFrom'].ms);
  assert.equal(launch.expectedFrom, 2008);
  assert.ok(EARLIER_FROM < launch.expectedFrom);
});

test('the fuels are petrol, diesel, hybrid and fully electric, and only fully electric is unsupported', () => {
  assert.deepEqual(FUELS, ['petrol', 'diesel', 'hybrid', 'ev']);
  assert.deepEqual(FUELS.filter(supported), ['petrol', 'diesel', 'hybrid']);
  assert.equal(supported(''), false);
});

test('the years run from 2027 down to 1995', () => {
  assert.equal(YEARS[0], '2027');
  assert.equal(YEARS.at(-1), '1995');
  assert.equal(YEARS.length, 33);
});

test('answers come only from the form\'s own values, and an old plug-in hybrid address reads as hybrid', () => {
  assert.deepEqual(readAnswers('?make=Perodua&year=2016&fuel=petrol&origin=new'), { make: 'perodua', model: '', year: '2016', fuel: 'petrol', origin: 'new' });
  assert.deepEqual(readAnswers('?make=%3Cscript%3E&year=1990&fuel=lpg&origin=x&model=a%20b'), EMPTY);
  assert.equal(readAnswers('?year=unknown').year, 'unknown');
  assert.equal(readAnswers('?fuel=phev').fuel, 'hybrid');
  assert.equal(readAnswers('?fuel=diesel').fuel, 'diesel');
  assert.equal(answersQuery({ make: 'proton', model: '', year: '2012', fuel: 'petrol', origin: '' }), 'make=proton&year=2012&fuel=petrol');
});

test('Perodua and Proton come first, then the other makes of the app\'s list, then the data\'s makes; unknown makes become Other make', () => {
  const listed = ['perodua', 'proton', 'audi', 'bmw', 'byd', 'chery', 'ford', 'gwm', 'honda', 'hyundai', 'isuzu', 'kia', 'lexus', 'mazda', 'mercedes-benz', 'mini', 'mitsubishi', 'nissan', 'peugeot', 'subaru', 'suzuki', 'toyota', 'volkswagen', 'volvo'];
  assert.equal(listed.length, 24);
  assert.deepEqual(makesFrom(null).map((m) => m.id), listed);
  assert.deepEqual(makesFrom(data).map((m) => m.id), [...listed, 'haval']);
  assert.equal(makesFrom(data).find((m) => m.id === 'honda').name, 'Honda');
  assert.equal(settle(car({ make: 'toyota' }), null).make, 'toyota'); // a listed make, known before the data loads
  assert.equal(settle(car({ make: 'tata' }), null).make, 'other');
  assert.equal(settle(car({ make: 'honda' }), data).make, 'honda');
  assert.equal(settle(car({ make: 'perodua', model: 'myvi' }), null).model, '');
  assert.equal(settle(car({ make: 'perodua', model: 'myvi' }), data).model, 'myvi');
  assert.deepEqual(modelsFor('other', data), []);
});

test('the form asks for the fuel, and for the year of every car but a fully electric one', () => {
  assert.deepEqual(missing(car({})), { fuel: true, year: false });
  for (const fuel of ['petrol', 'diesel', 'hybrid']) assert.deepEqual(missing(car({ fuel })), { fuel: false, year: true });
  assert.deepEqual(missing(car({ fuel: 'ev' })), { fuel: false, year: false });
});

test('fully electric cars are not supported, whatever else is said', () => {
  assert.deepEqual(verdictFor(car({ fuel: 'ev', year: '2020', make: 'perodua', model: 'myvi' }), data), { kind: 'no', reason: 'ev', track: 'not_supported' });
  assert.deepEqual(verdictFor(car({ fuel: 'ev' }), data), { kind: 'no', reason: 'ev', track: 'not_supported' });
});

test('petrol, diesel and hybrid cars from the threshold year on are expected to work, recond or not', () => {
  for (const fuel of ['petrol', 'diesel', 'hybrid']) {
    assert.equal(verdictFor(car({ fuel, year: '2008' }), data).kind, 'expected');
    assert.equal(verdictFor(car({ fuel, year: '2016', origin: 'recond' }), data).kind, 'expected');
    assert.equal(verdictFor(car({ fuel, year: '2016' }), launch).kind, 'expected');
  }
});

test('unknown years, marked models and older cars ask the owner first, with the reason for each', () => {
  const reason = (a) => verdictFor(car(a), data).reason;
  assert.equal(reason({ fuel: 'diesel', year: 'unknown' }), 'unknown');
  assert.equal(reason({ fuel: 'petrol', year: '2007' }), 'older');
  assert.equal(reason({ fuel: 'hybrid', year: String(EARLIER_FROM) }), 'older');
  assert.equal(reason({ fuel: 'petrol', year: String(EARLIER_FROM - 1) }), 'oldest');
  assert.equal(reason({ fuel: 'petrol', year: '1995' }), 'oldest');
  assert.equal(reason({ fuel: 'petrol', year: '2005', origin: 'recond' }), 'recond');
  assert.equal(reason({ fuel: 'petrol', year: '1998', origin: 'recond' }), 'recond');
  assert.equal(reason({ fuel: 'petrol', year: '2020', make: 'perodua', model: 'kancil' }), 'model');
  for (const a of [{ fuel: 'diesel', year: 'unknown' }, { fuel: 'petrol', year: '2007' }, { fuel: 'petrol', year: '1996' }, { fuel: 'diesel', year: '2003', origin: 'recond' }]) {
    const v = verdictFor(car(a), data);
    assert.equal(v.kind, 'ask');
    assert.equal(v.track, 'ask_first');
  }
});

test('only a tested-cars entry gives Tested, for any supported fuel', () => {
  const v = verdictFor(car({ fuel: 'petrol', year: '2020', make: 'perodua', model: 'myvi' }), data);
  assert.equal(v.kind, 'tested');
  assert.equal(v.entry.date, '2027-01-15');
  assert.equal(verdictFor(car({ fuel: 'diesel', year: '2020', make: 'perodua', model: 'myvi' }), data).kind, 'tested');
  assert.equal(verdictFor(car({ fuel: 'petrol', year: '2025', make: 'perodua', model: 'myvi' }), data).kind, 'expected');
  assert.equal(verdictFor(car({ fuel: 'ev', year: '2020', make: 'perodua', model: 'myvi' }), data).kind, 'no');
  for (const year of YEARS) {
    assert.notEqual(verdictFor(car({ fuel: 'petrol', year, make: 'perodua' }), launch).kind, 'tested');
  }
});

test('nothing is decided without a fuel, a supported car\'s year, or a threshold', () => {
  assert.equal(verdictFor(car({}), data), null);
  for (const fuel of ['petrol', 'diesel', 'hybrid']) assert.equal(verdictFor(car({ fuel }), data), null);
  assert.equal(verdictFor(car({ fuel: 'petrol', year: '2016' }), { ...data, expectedFrom: undefined }), null);
});
