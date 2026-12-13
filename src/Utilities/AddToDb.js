const readStoredIds = key => {
  const storedValue = localStorage.getItem(key);
  return storedValue ? JSON.parse(storedValue).map(Number) : [];
};

const addStoredId = (key, id) => {
  const storedIds = readStoredIds(key);
  const numericId = Number(id);

  if (storedIds.includes(numericId)) {
    return false;
  }

  localStorage.setItem(key, JSON.stringify([...storedIds, numericId]));
  return true;
};

const getStoredBook = () => readStoredIds('readList');
const addToStoredDb = id => addStoredId('readList', id);
const getStoredWishlist = () => readStoredIds('wishList');
const addToWishlist = id => addStoredId('wishList', id);

export { addToStoredDb, addToWishlist, getStoredBook, getStoredWishlist };
