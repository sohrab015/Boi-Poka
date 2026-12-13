const getStoredBook = () => {
  const storedBookStr = localStorage.getItem("readList");

  if (storedBookStr) {
    const storedBookData = JSON.parse(storedBookStr);
    return storedBookData;
  } else {
    return [];
  }
};

const addToStoredDb = (id) => {
  const storeBookData = getStoredBook();

  if (storeBookData.includes(id)) {
    alert("Brh, this item is already exist");
  } else {
    storeBookData.push(id);
    const data = JSON.stringify(storeBookData);
    localStorage.setItem("readList", data)
  }
};

export { addToStoredDb };
