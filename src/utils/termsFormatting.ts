// Terms & Conditions are stored as a single numbered string (e.g.
// "1. foo\n2. bar") so printing/export code doesn't need to change, but they
// are always EDITED as a list of individual points — one field per point —
// so a point can never be typed/pasted without a line break before the next
// number, which is what caused the garbled run-on printout.

// Splits on each "N." marker (but not a decimal like "1.5") so legacy text
// that has multiple points crammed onto one line still migrates cleanly into
// separate list items, and strips the leading "N." since the UI/printer
// re-numbers from the array position instead.
export const parseTermsToList = (text: string | undefined): string[] => {
  if (!text) return [];
  return text
    .split(/(?=\d{1,2}\.(?!\d))/g)
    .map((s) => s.replace(/^\d{1,2}\.\s*/, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
};

export const formatTermsList = (points: string[]): string =>
  points
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p, i) => `${i + 1}. ${p}`)
    .join('\n');
