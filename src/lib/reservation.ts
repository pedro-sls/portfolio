export type Interval = { start: number; end: number }; // fim exclusivo

/** Mesma regra do SIRA: há conflito se um começa antes de o outro acabar. */
export function findConflict<T extends Interval>(
  request: Interval,
  bookings: readonly T[],
): T | undefined {
  return bookings.find(
    (booking) => request.start < booking.end && request.end > booking.start,
  );
}

export function fitsOpeningHours(
  request: Interval,
  openingHours: Interval,
): boolean {
  return (
    request.start >= openingHours.start && request.end <= openingHours.end
  );
}
