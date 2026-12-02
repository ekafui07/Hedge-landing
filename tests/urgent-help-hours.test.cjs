const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const helperModule = { exports: {} };
const helperPath = path.join(__dirname, '../assets/js/urgent-help-hours.js');
vm.runInNewContext(fs.readFileSync(helperPath, 'utf8'), {
  module: helperModule,
  Intl,
  globalThis: {}
});
const isWithinOfficeHours = helperModule.exports;

const officeHours = {
  days: [1, 2, 3, 4, 5],
  start: '08:00',
  end: '17:00'
};

function accraTime(isoString) {
  return new Date(isoString);
}

test('returns true during office hours', () => {
  assert.equal(isWithinOfficeHours(accraTime('2026-12-01T10:30:00Z'), officeHours, 'Africa/Accra'), true);
});

test('returns false outside office hours', () => {
  assert.equal(isWithinOfficeHours(accraTime('2026-12-01T07:59:00Z'), officeHours, 'Africa/Accra'), false);
});

test('returns false on weekends', () => {
  assert.equal(isWithinOfficeHours(accraTime('2026-12-05T10:00:00Z'), officeHours, 'Africa/Accra'), false);
});

test('uses the configured timezone to determine the local day and time', () => {
  assert.equal(isWithinOfficeHours(accraTime('2026-12-07T20:00:00Z'), officeHours, 'Pacific/Auckland'), true);
});

test('includes opening time and excludes closing time', () => {
  assert.equal(isWithinOfficeHours(accraTime('2026-12-01T08:00:00Z'), officeHours, 'Africa/Accra'), true);
  assert.equal(isWithinOfficeHours(accraTime('2026-12-01T17:00:00Z'), officeHours, 'Africa/Accra'), false);
});
