// The compatibility checker's data (03b §6.3; rulings C10 and C20). Owner: the compatibility builder (07 §2.2).
// Plain data. /compatibility loads it on first use, as its own chunk, never in the page's first load (07 §14):
// src/pages/compatibility/data.js imports it when someone starts on the checker or opens a result link.
//
// Sources: the owner's compatibility file (1 January 2027): BYKI works with petrol, diesel and hybrid cars that
// support OBD2 and have the standard 16-pin port, and cars made from about 2008 are the most likely to support it.
// - expectedFrom: the year from which a car of a supported fuel is "Expected to work" (the owner's "about 2008");
//   before it the checker says "Check with us first". The words print it through the fact cars.expectedFrom, which
//   must hold the same year (verdict.test.js): this chunk does not load facts.js.
// - makes: makes after the page's own list (verdict.js FIRST_MAKES: Perodua, Proton, then the other makes of the
//   BYKI app's car list). None yet.
// - models: per make, the Model question's options. None yet, so the page leaves the question out.
//   notTested: true marks a model the owner knows needs a check first (for example a model that uses only its
//   maker's own protocol): its verdict is "Check with us first".
// - tested: the owner's tested cars (Q10). Empty at launch, so no verdict says "Tested". Each entry is a car of a
//   supported fuel, with the date of the test.
//
// Shapes:
//   makes:  [{ id: 'honda', name: 'Honda' }]
//   models: { perodua: [{ id: 'myvi', name: 'Myvi' }, { id: 'kancil', name: 'Kancil', notTested: true }] }
//   tested: [{ make: 'perodua', model: 'myvi', from: 2018, to: 2024, date: '2027-01-15' }]

export const expectedFrom = 2008;

export const makes = [];

export const models = {};

export const tested = [];
