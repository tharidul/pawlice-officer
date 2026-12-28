/* Dependency-free Node verification for assets/game.js scoring, rank, unlocks, and storage fallback. */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const gameSource = fs.readFileSync(path.join(root, 'assets', 'game.js'), 'utf8');
const casesSource = fs.readFileSync(path.join(root, 'assets', 'cases.js'), 'utf8');

function createHarness({ storageMode = 'memory', initialData = null } = {}) {
  const store = new Map();
  if (initialData !== null) {
    store.set('pawlice.career.v1', typeof initialData === 'string' ? initialData : JSON.stringify(initialData));
  }

  const storageNote = { hidden: true };
  const elements = new Map([
    ['#storage', storageNote],
    ['#flag', { checked: false }],
    ['#proof', { value: '', disabled: true }],
    ['#clues', { hidden: true, scrollIntoView() {} }],
    ['#hint', { hidden: false }],
    ['#tally', { textContent: '' }],
    ['#game h1', { focus() {} }],
    ['#game h2', { focus() {} }],
    ['.storefront button', { focus() {}, closest() { return { scrollIntoView() {} }; } }],
  ]);
  const stopButtons = new Map();
  const gameEl = { innerHTML: '' };
  const listeners = { change: [], click: [] };

  const localStorage = {
    getItem(key) {
      if (storageMode === 'throw') throw new Error('Storage disabled');
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      if (storageMode === 'throw') throw new Error('Storage disabled');
      store.set(key, String(value));
    },
  };

  const document = {
    querySelector(selector) {
      if (selector === '#proof' && !gameEl.innerHTML.includes('id="proof"')) return null;
      if (selector === '#flag' && !gameEl.innerHTML.includes('id="flag"')) return null;
      if (selector === '#storage' && !gameEl.innerHTML.includes('id="storage"')) return null;
      if (elements.has(selector)) return elements.get(selector);
      const stopMatch = selector.match(/^\[data-stop="(\d+)"\]$/);
      if (stopMatch) {
        if (!stopButtons.has(selector)) stopButtons.set(selector, { textContent: '' });
        return stopButtons.get(selector);
      }
      return null;
    },
    addEventListener(type, fn) {
      if (listeners[type]) listeners[type].push(fn);
    },
  };

  const context = {
    Object, Array, Number, String, JSON, Math, Map, Error,
    localStorage,
    document,
    game: gameEl,
    $: (sel) => document.querySelector(sel),
    window: { scrollTo() {} },
  };
  vm.createContext(context);
  vm.runInContext(casesSource, context, { filename: 'cases.js' });
  vm.runInContext(gameSource, context, { filename: 'game.js' });

  const dispatchClick = (dataset) => {
    const button = { dataset };
    const event = { target: { closest: (sel) => (sel === '#game button' ? button : null) } };
    for (const fn of listeners.click) fn(event);
  };

  const setFlag = (stopIndex, checked, proofValue = '') => {
    dispatchClick({ stop: String(stopIndex) });
    const flagEl = elements.get('#flag');
    const proofEl = elements.get('#proof');
    flagEl.checked = checked;
    proofEl.value = checked ? proofValue : '';
    for (const fn of listeners.change) fn({ target: { id: 'flag' } });
    if (checked) {
      proofEl.value = proofValue;
      for (const fn of listeners.change) fn({ target: { id: 'proof' } });
    }
  };

  return {
    ctx: context,
    store,
    storageNote,
    gameEl,
    dispatchClick,
    setFlag,
    getCareer: () => vm.runInContext('career', context),
    getPersistent: () => vm.runInContext('persistent', context),
    getMissions: () => vm.runInContext('missions', context),
    getResult: () => vm.runInContext('result', context),
    evalCase: (idx, flags) => vm.runInContext(`evaluateCase(missions[${idx}], ${JSON.stringify(flags)})`, context),
    rank: (score) => vm.runInContext(`rank(${score})`, context),
    avg: () => vm.runInContext('career.reduce((s, x) => s + x.best, 0) / 3', context),
    render: () => vm.runInContext('renderGame()', context),
  };
}

// 1. Empty report scores 0
{
  const h = createHarness();
  const r = h.evalCase(0, {});
  assert.equal(r.total, 450);
  assert.equal(r.points, 0);
  assert.equal(r.score, 0);
  assert.equal(h.rank(r.score), 'Rookie');
}

// 2. False-alarm-only report clamps at floor 0
{
  const h = createHarness();
  const r = h.evalCase(0, { 1: '0' });
  assert.equal(r.points, 0);
  assert.equal(r.score, 0);
  assert.equal(r.rows[1].value, -50);
  assert.equal(r.rows[1].label, 'False alarm');
}

// 3. 100 found + 50 matching evidence - 50 false alarm
{
  const h = createHarness();
  const onlyFound = h.evalCase(0, { 0: '' });
  assert.equal(onlyFound.points, 100);
  assert.equal(onlyFound.rows[0].label, 'Found · evidence missing or incorrect');

  const wrongEvidence = h.evalCase(0, { 0: '1' });
  assert.equal(wrongEvidence.points, 100);

  const verified = h.evalCase(0, { 0: '0' });
  assert.equal(verified.points, 150);
  assert.equal(verified.rows[0].label, 'Verified');

  const verifiedPlusFalse = h.evalCase(0, { 0: '0', 1: '0' });
  assert.equal(verifiedPlusFalse.points, 100);

  const perfect = h.evalCase(0, { 0: '0', 2: '1', 3: '1' });
  assert.equal(perfect.points, 450);
  assert.equal(perfect.score, 100);
}

// 4. Repeated/duplicate flags on the same stop earn no extra points
{
  const h = createHarness();
  h.dispatchClick({ start: '0' });
  h.setFlag(0, true, '0');
  h.setFlag(0, false);
  h.setFlag(0, true, '0');
  h.setFlag(0, true, '0');
  h.dispatchClick({ action: 'submit' });
  assert.equal(h.getResult().points, 150);
  assert.equal(Object.keys(h.getCareer()[0].flags).length, 0);
}

// 5. Rank thresholds: 25%, 60%, 80%, 95%
{
  const h = createHarness();
  const cases = [
    [0, 'Rookie'],
    [24.99, 'Rookie'],
    [25, 'Patrol Officer'],
    [59.99, 'Patrol Officer'],
    [60, 'Detective'],
    [79.99, 'Detective'],
    [80, 'Inspector'],
    [94.99, 'Inspector'],
    [95, 'Chief Inspector'],
    [100, 'Chief Inspector'],
  ];
  for (const [score, expected] of cases) {
    assert.equal(h.rank(score), expected, `rank(${score})`);
  }
}

// 6. Plan scenario: 90/60/0 -> 50% Patrol Officer; 90/90/0 -> 60% Detective
{
  const h = createHarness({
    initialData: [
      { best: 90, done: true, flags: {} },
      { best: 60, done: true, flags: {} },
      { best: 0, done: false, flags: {} },
    ],
  });
  assert.equal(h.avg(), 50);
  assert.equal(h.rank(h.avg()), 'Patrol Officer');

  const h2 = createHarness({
    initialData: [
      { best: 90, done: true, flags: {} },
      { best: 90, done: true, flags: {} },
      { best: 0, done: false, flags: {} },
    ],
  });
  assert.equal(h2.avg(), 60);
  assert.equal(h2.rank(h2.avg()), 'Detective');
}

// 7. Sequential unlock + replay cannot lower best score
{
  const h = createHarness();
  h.render();
  assert.match(h.gameEl.innerHTML, /data-start="1" disabled/);
  assert.match(h.gameEl.innerHTML, /data-start="2" disabled/);

  // Complete PawMart perfectly -> unlocks MeowCloud, career avg = 33.3% (Patrol Officer)
  h.dispatchClick({ start: '0' });
  h.setFlag(0, true, '0');
  h.setFlag(2, true, '1');
  h.setFlag(3, true, '1');
  h.dispatchClick({ action: 'submit' });
  assert.equal(h.getCareer()[0].best, 100);
  assert.equal(h.getCareer()[0].done, true);
  assert.equal(h.rank(h.avg()), 'Patrol Officer');
  h.dispatchClick({ action: 'back' });
  assert.doesNotMatch(h.gameEl.innerHTML, /data-start="1" disabled/);
  assert.match(h.gameEl.innerHTML, /data-start="2" disabled/);

  // Replay PawMart with 0 points -> best must stay 100
  h.dispatchClick({ start: '0' });
  h.dispatchClick({ action: 'submit' });
  assert.equal(h.getResult().score, 0);
  assert.equal(h.getCareer()[0].best, 100);

  // Complete MeowCloud -> unlocks PurrAI
  h.dispatchClick({ start: '1' });
  h.dispatchClick({ action: 'submit' });
  assert.equal(h.getCareer()[1].done, true);
  h.dispatchClick({ action: 'back' });
  assert.doesNotMatch(h.gameEl.innerHTML, /data-start="2" disabled/);
}

// 8. Disabled-storage fallback keeps the game playable in memory and surfaces warning
{
  const h = createHarness({ storageMode: 'throw' });
  assert.equal(h.getPersistent(), false);
  h.render();
  assert.match(h.gameEl.innerHTML, /id="storage" role="status" >Storage unavailable/);

  h.dispatchClick({ start: '0' });
  h.setFlag(0, true, '0');
  h.dispatchClick({ action: 'submit' });
  assert.equal(h.storageNote.hidden, false);
  assert.equal(h.getCareer()[0].best, 150 * 100 / 450);
  assert.equal(h.getCareer()[0].done, true);
}

console.log('Verified scoring math, floor, duplicate flags, rank thresholds, 90/60/0 -> 50% / 90/90/0 -> 60% Detective, sequential unlocks, replay max, and disabled-storage fallback.');
