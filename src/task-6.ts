function loadFromStorage<T>(key:string, defaultValue:T):T {
  const saved = localStorage.getItem(key);
  return saved === null ? defaultValue : JSON.parse(saved);
}

const theme = loadFromStorage("theme", "light");
const volume = loadFromStorage("volume", 50);
const favorites:string[] = loadFromStorage("favorites", []);

favorites.push("Phone");

console.log(theme, volume, favorites);