import { addNextPage } from './pagination';

// Makes a list like [{ code: 'C0' }, { code: 'C1' }, ...]
const makeItems = (count: number) => Array.from({ length: count }, (_, i) => ({ code: `C${i}` }));

describe('addNextPage', () => {
  it('returns the first page from an empty list', () => {
    const result = addNextPage([], makeItems(50), 20);
    expect(result).toHaveLength(20);
    expect(result[0].code).toBe('C0');
  });

  it('adds the next 20 items after the shown ones', () => {
    const all = makeItems(50);
    const result = addNextPage(all.slice(0, 20), all, 20);
    expect(result).toHaveLength(40);
    expect(result[20].code).toBe('C20');
  });

  it('never adds duplicates, even if called twice or the data has repeats', () => {
    const all = [...makeItems(25), { code: 'C3' }, { code: 'C10' }];
    const twice = addNextPage(addNextPage([], all, 20), all, 20);
    const codes = twice.map((item) => item.code);
    expect(new Set(codes).size).toBe(codes.length);
    expect(codes).toHaveLength(25);
  });

  it('stops at the end of the list', () => {
    const all = makeItems(5);
    expect(addNextPage(all, all, 20)).toEqual(all);
  });
});
