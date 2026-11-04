// Colors that annotations are drawn with in place of their stored colors, e.g. to
// tell colors apart on displays with a limited gamut. Stored colors are unchanged.
let displayColors = new Map();

/**
 * @param {Object<string, string> | null} colors Stored color -> displayed color
 */
export function setDisplayColors(colors) {
	displayColors = new Map(Object.entries(colors || {}).map(([from, to]) => [from.toLowerCase(), to]));
}

export function getDisplayColor(color) {
	return (color && displayColors.get(color.toLowerCase())) || color;
}
