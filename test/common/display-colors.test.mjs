import assert from 'node:assert/strict';
import test from 'node:test';

import { getDisplayColor, setDisplayColors } from '../../src/common/display-colors.mjs';

test('substitutes mapped colors case-insensitively', () => {
	setDisplayColors({ '#F19837': '#f17a37' });
	assert.equal(getDisplayColor('#f19837'), '#f17a37');
	assert.equal(getDisplayColor('#F19837'), '#f17a37');
	assert.equal(getDisplayColor('#ffd400'), '#ffd400');
});

test('keeps stored colors without a mapping', () => {
	setDisplayColors(null);
	assert.equal(getDisplayColor('#f19837'), '#f19837');
	assert.equal(getDisplayColor(undefined), undefined);
});
