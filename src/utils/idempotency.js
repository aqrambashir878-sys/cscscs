const memory = new Map();
function storageKey(scope) { return `bsite-pending:${scope}`; }
export function pendingKey(scope) {
  let saved = memory.get(scope);
  try { saved ??= JSON.parse(sessionStorage.getItem(storageKey(scope))); } catch { /* Use memory when storage is unavailable. */ }
  if (saved?.key) return saved.key;
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  saved = { key: Array.from(bytes, b => b.toString(16).padStart(2, '0')).join(''), at: Date.now() };
  memory.set(scope, saved);
  try { sessionStorage.setItem(storageKey(scope), JSON.stringify(saved)); } catch { /* Memory remains usable. */ }
  return saved.key;
}
export function clearPending(scope) {
  memory.delete(scope);
  try { sessionStorage.removeItem(storageKey(scope)); } catch { /* No persistent storage. */ }
}
