// Dates in AP style, the way the stories write them: "Nov. 17, 2026", "March 25, 2026".
const AP_MONTHS = ["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];

export function apDate(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) throw new Error(`apDate needs YYYY-MM-DD, got ${iso}`);
  const month = AP_MONTHS[Number(m[2]) - 1];
  if (!month) throw new Error(`apDate: bad month in ${iso}`);
  return `${month} ${Number(m[3])}, ${m[1]}`;
}

/** "1:05" -> 65, for the YouTube start parameter. */
export function toSeconds(at: string): number {
  const parts = at.split(":").map(Number);
  if (parts.some((n) => !Number.isInteger(n) || n < 0)) throw new Error(`bad timestamp ${at}`);
  return parts.reduce((total, n) => total * 60 + n, 0);
}
