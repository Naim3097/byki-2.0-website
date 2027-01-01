// The iPhone tester checks exist twice (the owner, 1 January 2027, item 11): src/lib/tester.js in the browser and
// server/testers/ios.js on the server, because server code imports only its own files (07 §11.2). This keeps them
// the same: the same limits and fields, and the same answer for every input below and for 2,000 random ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as site from '../src/lib/tester.js';
import * as server from '../server/testers/ios.js';

const NAMES = ['Ali', '', ' ', 'A', 'Siti @ Aminah', 'www.x.example', 'see https://x', 'HTTP:x', '12345', 'Ali 2', 'x'.repeat(80),
  'x'.repeat(81), 'A\u0000b', 'A\u0085b', 'Tab\there', 'Line\nbreak', '李明', 'Zoë', '=SUM(A1)', null, 42, ['Ali'], {}];
const EMAILS = ['a@b.co', 'A@B.CO', 'no-at', 'a@b', 'a b@c.de', '@b.co', 'a@b.co ', `${'a'.repeat(114)}@b.com`, `${'a'.repeat(115)}@b.com`, '', null, 7];
const PHONES = ['0123456789', '012-345 6789', '+60123456789', '60123456789', '123456789', '0312345678', '01123456789',
  '+60 1-2345-67890', '(012) 345.6789', '+441234567890', '012345', '0'.repeat(21), '+60123456789012', '', null, 60123456789];

test('the same limits and fields', () => {
  assert.deepEqual({ ...server.LIMITS }, site.LIMITS);
  assert.deepEqual([...server.FIELDS], site.FIELDS);
});

test('the same answer for every listed combination', () => {
  let n = 0;
  for (const name of NAMES) for (const email of EMAILS) for (const phone of PHONES) for (const lang of ['en', 'ms', 'xx', undefined]) {
    const input = { name, email, phone, lang };
    assert.deepEqual(server.parseTester(input), site.parseTester(input), JSON.stringify(input));
    n += 1;
  }
  for (const odd of [null, undefined, 'text', 5, [], [{ name: 'Ali' }]]) assert.deepEqual(server.parseTester(odd), site.parseTester(odd));
  assert.ok(n > 10_000);
});

test('the same answer for random inputs', () => {
  let seed = 20270101;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const ALPHABET = 'aZ9 @.+-()_/\'’\u0000\u00a0\t李é=:wh';
  const str = (max) => Array.from({ length: Math.floor(rand() * max) }, () => ALPHABET[Math.floor(rand() * ALPHABET.length)]).join('');
  for (let i = 0; i < 2000; i += 1) {
    const input = { name: str(90), email: `${str(10)}@${str(8)}.${str(4)}`, phone: `0${String(Math.floor(rand() * 1e11))}`.slice(0, Math.floor(rand() * 14)), lang: rand() < 0.5 ? 'ms' : 'en' };
    assert.deepEqual(server.parseTester(input), site.parseTester(input), JSON.stringify(input));
  }
});
