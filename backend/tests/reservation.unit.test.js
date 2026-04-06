import test from 'node:test';
import assert from 'node:assert/strict';
import { hasTimeConflict } from '../src/utils/time.js';

test('hasTimeConflict returns true for overlapping time ranges', () => {
	assert.equal(hasTimeConflict('09:00', '10:00', '09:30', '10:30'), true);
});

test('hasTimeConflict returns false for adjacent time ranges', () => {
	assert.equal(hasTimeConflict('09:00', '10:00', '10:00', '11:00'), false);
});
