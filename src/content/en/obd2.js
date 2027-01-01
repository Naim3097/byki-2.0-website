// Words for /obd2, "The reference" (English). Owner: the obd2 builder; meta by the foundation. Shape: 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; {name} at run time.
// Lines marked [NR] need a native Malay speaker (03b §8). [new] marks an interface string no document supplies (ruling C21).
// Sources: 772ca36 src/content/en.js 647-840, kept by 03b §6.8 with its changes (679 removed, 686 without the
// US year, 703 with the app's P0171 causes, 822 hidden while IM Readiness and Freeze Frame are gated); meta from
// 03 §6.2 (ruling C8); meta.ogLine and meta.ogLabel from request assets-002; the decoder's demo links from 04 §5.7;
// the #light figure's alt from docs/revamp/build/generated/manifest.md §1 and its caption from ruling C22.
// Numbers and standard names (protocols, pins, services, PIDs, units, code titles) live in src/data/obd2.js;
// the typical values of live readings are facts (src/content/facts.js, live.*).
export default {
  meta: {
    title: 'What is OBD2? Port, fault codes and live data | BYKI',
    description: 'How OBD2 works: where the port is, how to read a fault code such as P0420, what the check-engine light means and which live readings cars report.',
    ogAlt: 'BYKI. What is OBD2? Example fault code P0420.',
    ogLine: 'What is OBD2?',
    ogLabel: 'Fault code · Example',
    updated: '2026-12-30',
  },
  head: {
    h: 'What is OBD2?',
    // R3 (the owner's item 4, 1 January 2027): "This page explains the OBD2 port, fault codes, the check-engine light
    // and live data. The information applies to any OBD2 scanner." is gone: "On this page" lists the sections.
    lead: 'OBD2 is the standard system cars use to monitor themselves and report faults.',
  },
  what: {
    nav: 'How OBD2 works',
    h: 'How OBD2 works',
    texts: [
      'OBD stands for on-board diagnostics. The engine computer monitors its sensors all the time. When a reading goes out of range, the computer stores a fault code and, for more serious faults, turns on the check-engine light.',
      'OBD2 is the second generation of this system. It uses the same port, the same code format and the same commands across different car makes. It was created for emissions control, so it mainly covers the engine and exhaust systems.',
    ],
    facts: [
      ['Port', '16 pins, with the same shape in every OBD2 car'], // "every OBD2 car": 03b §2.5 bans "every car"
      ['Code format', 'One letter and four characters, for example P0171'],
      ['Commands', 'Ten standard services that any scanner can use'],
      ['EOBD', 'The European version of OBD2. For drivers, it works the same way'],
    ],
  },
  socket: {
    nav: 'Port and protocols',
    h: 'The OBD2 port and its protocols',
    text: 'Every OBD2 car has the same port, but each car uses one of five communication protocols. Select a protocol to see which pins it uses.',
    pick: 'Protocol', // [new] the protocol picker's name
    figure: 'OBD2 port with 16 pins. Pins lit for {protocol}: {pins}', // [new] the drawing's accessible name; one pin or more
    pin: 'Pin {n}: {name}',
    after: 'Pins 4 and 5 are ground, and pin 16 is battery power. These three pins are connected in every OBD2 car. Pin 16 has power even when the ignition is off, which is how an adapter gets its power.',
    tableH: 'The five OBD2 protocols',
    // The owner's compatibility file (1 January 2027), blocks 9 and 13: BYKI supports all five.
    byki: 'BYKI supports all five protocols and finds your car’s protocol automatically when it connects. The questions BYKI asks are the same on all five, so BYKI works the same way whichever protocol your car uses.',
    cols: ['Protocol', 'Standard', 'Pins', 'Speed'],
    pins: { // the pins a protocol lights; 4, 5 and 16 are in after (the old page named only these)
      '2': 'SAE J1850 bus, positive',
      '6': 'CAN high',
      '7': 'K-line',
      '10': 'SAE J1850 bus, negative',
      '14': 'CAN low',
      '15': 'L-line',
    },
    protocols: {
      // The cars that use each protocol: the owner's compatibility file, 1 January 2027, block 9 (it gives the years).
      can: ['Most cars made from about 2008', '250 or 500 kbit/s'],
      kwp: ['Many cars made from about 2000 to 2010', 'Up to 10.4 kbit/s'],
      iso: ['Many Asian and European cars made up to about 2005', '10.4 kbit/s'],
      pwm: ['Ford group cars made up to about 2007', '41.6 kbit/s'],
      vpw: ['GM and Chrysler cars made up to about 2007', '10.4 kbit/s'],
    },
  },
  codes: {
    nav: 'Reading a fault code',
    h: 'How to read a fault code',
    text: 'A fault code has five characters, and each one has a meaning. Choose an example or enter a code to see what each character tells you.',
    kindsH: 'Types of fault code',
    facts: [
      ['Confirmed', 'The car has detected the fault on enough drives to be sure. The check-engine light is usually on'],
      ['Pending', 'Detected on one drive. If it does not happen again, the car removes it'],
      ['Permanent', 'Stays after codes are cleared, until the car passes its own tests. A scanner cannot erase it'],
    ],
    // 703, with the causes of the app's P0171 entry and the demo's sample data (03b §5 row 19).
    after: 'A fault code tells you where the car detected a problem. It does not tell you which part to replace. For example, P0171 means the fuel mixture is too lean. The cause could be an air leak, a weak fuel pump or a dirty injector, and a mechanic needs to find out which.',
  },
  decoder: {
    pick: 'Examples',
    field: 'Fault code',
    hint: 'Five characters, for example P0420', // [new]
    label: 'Fault code · Example', // the readout's label for an example: the share card's label (request assets-002)
    labelTyped: 'Fault code', // [new] the readout's label for a code the visitor typed
    parts: ['System', 'Defined by', 'Area', 'Fault'],
    systems: {
      P: ['Powertrain', 'Engine, gearbox and emissions'],
      B: ['Body', 'Airbags, seats, air conditioning and lighting'],
      C: ['Chassis', 'Brakes, steering and suspension'],
      U: ['Network', 'Communication between the car’s computers'],
    },
    standard: ['Standard', 'Same meaning on every make'],
    maker: ['Manufacturer', 'Meaning depends on the make'],
    powertrain: {
      '0': 'Fuel and air metering, emission controls',
      '1': 'Fuel and air metering',
      '2': 'Fuel and air metering, injector circuit',
      '3': 'Ignition system or misfire',
      '4': 'Emission controls',
      '5': 'Vehicle speed and idle control',
      '6': 'Computer and output circuits',
      '7': 'Transmission',
      '8': 'Transmission',
      '9': 'Transmission',
      A: 'Hybrid propulsion',
      B: 'Hybrid propulsion',
      C: 'Hybrid propulsion',
    },
    network: {
      '0': 'Network wiring',
      '1': 'Lost communication with a computer',
      '2': 'Lost communication with a computer',
      '3': 'Software mismatch',
      '4': 'Invalid data',
    },
    group: 'Group {x}',
    makerArea: 'Defined by the manufacturer',
    fault: 'Fault {n} in this area',
    withTitle: 'In the BYKI app you also see the symptoms, the common causes and what to do.',
    standardOnly: 'This is a standard code. Read it in the BYKI app to see its meaning and what to do.',
    // Qualified as the fact codes.makes is (06 C23): the app explains a maker's codes only for the makes it covers.
    makerOnly: 'This is a manufacturer-specific code. Set the make of your car in the BYKI app to see what it means for your car, if the app covers that make.',
    invalid: 'A fault code starts with P, B, C or U, followed by four characters. Example: P0171.',
    empty: 'Enter a fault code.',
    demo: 'See how the BYKI app explains it', // 04 §5.7: P0171 and P0300, the demo's two codes
    demoOther: 'See the BYKI app on a sample car', // 04 §5.7 [new]: every other code
  },
  light: {
    nav: 'Check-engine light',
    h: 'What the check-engine light means',
    facts: [
      ['On steadily', 'A fault code is stored. In most cases the car is safe to drive, but read the code soon'],
      ['Flashing', 'The engine is misfiring badly. Reduce speed and have the car checked immediately'],
      ['At start-up', 'The light comes on briefly, then goes off. This is normal. The car is testing the lamp'],
      ['Goes off again', 'The fault has stopped occurring. The code may still be stored'],
    ],
    after: 'The check-engine light only covers the engine and emissions systems. Brakes, airbags and steering have their own warning lights and are not part of OBD2.',
    alt: 'Check-engine light on: an amber engine symbol lit on a dark instrument panel', // manifest §1
    // R3 (the owner's item 4): no "Illustration: the check-engine light. Its official name is the malfunction
    // indicator lamp (MIL)." caption; the glossary gives MIL.
  },
  services: {
    nav: 'OBD2 services',
    h: 'OBD2 services (modes)',
    text: 'OBD2 defines ten services, numbered 01 to 0A. Workshops often call them modes. Every OBD2 scanner uses these same services.',
    cols: ['No.', 'Service', 'What it provides', 'In BYKI'],
    yes: 'Yes',
    no: 'No',
    unknown: 'If the car reports it', // [new] R3 (CHECK-UI F2): a service whose use depends on the car; none since the owner's compatibility file (1 January 2027)
    rows: {
      '01': ['Live data', 'Current engine readings'],
      '02': ['Freeze frame', 'Readings saved when a fault was detected'],
      '03': ['Stored fault codes', 'Faults the car has confirmed'],
      '04': ['Clear codes', 'Erases stored codes and turns off the check-engine light'],
      '05': ['Oxygen sensor tests', 'Used by older cars. CAN cars report these in service 06'],
      '06': ['On-board test results', 'Results of the car’s own component tests'],
      '07': ['Pending fault codes', 'Faults detected once and not yet confirmed'],
      '08': ['System control', 'Lets a scanner run a test on the car'],
      '09': ['Vehicle information', 'The VIN and calibration numbers'],
      '0A': ['Permanent fault codes', 'Codes that only the car’s own tests can remove'],
    },
  },
  readings: {
    nav: 'Live data readings',
    h: 'Common live data readings (PIDs)',
    text: 'Each live reading has a standard number called a PID. A car only reports the readings it has sensors for, so the list differs from car to car. These are the readings drivers use most.',
    cols: ['PID', 'Reading', 'Unit', 'What it shows', 'Typical value'],
    // Units written differently in this language. Others as the standard writes them.
    units: { 'km/h': 'km/h' },
    rows: {
      '05': ['Coolant temperature', 'Engine operating temperature', '{fact:live.coolant}'],
      '0C': ['Engine speed', 'How fast the engine is turning', '{fact:live.idle}'],
      '0D': ['Vehicle speed', 'Speed measured by the engine computer', ''],
      '04': ['Engine load', 'How hard the engine is working', ''],
      '11': ['Throttle position', 'How far the throttle is open', ''],
      '06': ['Short-term fuel trim', 'Immediate correction to the fuel mixture', '{fact:live.trim}'],
      '07': ['Long-term fuel trim', 'Learned correction to the fuel mixture', '{fact:live.trim}'],
      '0B': ['Intake manifold pressure', 'Air pressure in the intake manifold', ''],
      '0F': ['Intake air temperature', 'Temperature of the air entering the engine', ''],
      '10': ['Mass air flow', 'Amount of air entering the engine, if the car has this sensor', ''],
      '0E': ['Timing advance', 'Ignition timing', ''],
      '42': ['Control module voltage', 'Voltage at the engine computer', '{fact:live.voltage}'],
      '2F': ['Fuel level', 'Fuel level from the tank sensor', ''],
      '1F': ['Run time', 'Time since the engine was started', ''],
      '33': ['Barometric pressure', 'Outside air pressure', ''],
      '46': ['Ambient air temperature', 'Outside air temperature, if the car reports it', ''],
    },
    note: 'Typical values are for a warm petrol engine in good condition.', // R3 (the owner's item 4): "Check the specifications for your own car." is gone
  },
  tests: {
    nav: 'Readiness and freeze frame',
    h: 'Readiness monitors and freeze frame',
    text: 'While you drive, the car tests its own emission systems. Each test is called a monitor. Readiness shows which monitors have completed since the fault codes were last cleared.',
    monitors: [
      ['Misfire', 'Detects cylinders that fail to fire'],
      ['Fuel system', 'Monitors how much the fuel mixture is being corrected'],
      ['Components', 'Checks sensors and wiring for faults'],
      ['Catalyst', 'Checks that the catalytic converter is working'],
      ['Evaporative system', 'Checks the fuel tank for vapour leaks'],
      ['Oxygen sensor', 'Checks the sensors that measure the exhaust gas'],
      ['Oxygen sensor heater', 'Checks the heaters in those sensors'],
      ['EGR / VVT', 'Checks exhaust gas recirculation or valve timing'],
    ],
    after: 'All monitors restart after fault codes are cleared or the battery is disconnected. Most of them complete within a few days of mixed driving that includes a cold start, city driving and steady highway driving. A vehicle inspection that reads readiness expects the monitors to be complete.',
    frameH: 'Freeze frame',
    frameText: 'When a fault sets a code, the car saves the engine readings from that moment, such as speed, load, temperature and fuel trim. A mechanic uses them to see the conditions in which the fault occurred.',
    // 822, the link to the app's IM Readiness and Freeze Frame, stays out while they are gated (03 §5.2; Q8).
  },
  words: {
    nav: 'Glossary',
    h: 'OBD2 glossary',
    items: [
      ['CAN', 'Controller Area Network. The wiring and protocol that modern cars use between their computers.'],
      ['DTC', 'Diagnostic trouble code. The standard name for a fault code such as P0171.'],
      ['ECU', 'Electronic control unit. One of the car’s computers. The engine’s computer is often called the ECM or PCM.'],
      ['EOBD', 'The European version of OBD2.'],
      ['Freeze frame', 'Engine readings that the car saves at the moment a fault is detected.'],
      ['Fuel trim', 'The amount of fuel the engine computer adds or removes to keep the mixture correct.'],
      ['MIL', 'Malfunction indicator lamp. The official name for the check-engine light.'],
      ['PID', 'Parameter ID. The number of a live reading, such as 05 for coolant temperature.'],
      ['Readiness', 'Whether the car’s emission self-tests have completed since fault codes were last cleared.'],
      ['VIN', 'Vehicle identification number. The 17-character number that identifies the car.'],
    ],
  },
};
