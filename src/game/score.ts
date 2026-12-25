/** The best score with 1, 2 or 3 open hints. */
export const maxPoints = (hints: number) => 1250 - 250 * hints;

/** The rule of the app: every year off costs 4 % of the maximum, and 25 years off is zero. */
export const score = (yearsOff: number, hints: number) =>
	Math.round(maxPoints(hints) * Math.max(0, 1 - yearsOff / 25));
