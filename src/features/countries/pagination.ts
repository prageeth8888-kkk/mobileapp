export const PAGE_SIZE = 20;

// Returns the shown items plus the next `pageSize` items from `all`.
// Items are matched by `code`, so the same country is never added twice,
// even if onEndReached fires several times or `all` contains duplicates.
export function addNextPage<T extends { code: string }>(
  shown: T[],
  all: T[],
  pageSize: number = PAGE_SIZE,
): T[] {
  const seen = new Set(shown.map((item) => item.code));
  const result = [...shown];

  for (const item of all) {
    if (result.length >= shown.length + pageSize) break;
    if (!seen.has(item.code)) {
      seen.add(item.code);
      result.push(item);
    }
  }
  return result;
}
