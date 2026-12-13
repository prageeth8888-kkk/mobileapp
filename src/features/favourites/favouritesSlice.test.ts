import reducer, { setFavourites, toggleFavourite } from './favouritesSlice';

const sriLanka = { code: 'LKA', name: 'Sri Lanka', flag: 'lk.png', region: 'Asia' };
const japan = { code: 'JPN', name: 'Japan', flag: 'jp.png', region: 'Asia' };

describe('favouritesSlice', () => {
  it('starts empty', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({ items: [] });
  });

  it('adds a country that is not a favourite yet', () => {
    const state = reducer({ items: [] }, toggleFavourite(sriLanka));
    expect(state.items).toEqual([sriLanka]);
  });

  it('removes a country that is already a favourite', () => {
    const state = reducer({ items: [sriLanka, japan] }, toggleFavourite(sriLanka));
    expect(state.items).toEqual([japan]);
  });

  it('replaces the list with saved favourites', () => {
    const state = reducer({ items: [] }, setFavourites([japan]));
    expect(state.items).toEqual([japan]);
  });
});
