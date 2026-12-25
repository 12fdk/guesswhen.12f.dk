import assert from 'node:assert/strict';
import test from 'node:test';
import { maxPoints, score } from './score.ts';

test('each extra hint lowers the maximum by 250', () => {
	assert.deepEqual([1, 2, 3].map(maxPoints), [1000, 750, 500]);
});

test('points fall with the distance and never go below zero', () => {
	assert.equal(score(2, 2), 690);
	assert.equal(score(5, 1), 800);
	assert.equal(score(25, 1), 0);
	assert.equal(score(90, 1), 0);
	assert.equal(score(0, 3), 500);
});
