export function generateShortId(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function saveURL(urlData) {
  const existing = JSON.parse(localStorage.getItem('urls') || '[]');
  existing.push(urlData);
  localStorage.setItem('urls', JSON.stringify(existing));
}

export function getURLs() {
  return JSON.parse(localStorage.getItem('urls') || '[]');
}

export function incrementClick(shortId) {
  const urls = JSON.parse(localStorage.getItem('urls') || '[]');
  const index = urls.findIndex(u => u.shortId === shortId);
  if (index !== -1) {
    urls[index].clicks += 1;
    localStorage.setItem('urls', JSON.stringify(urls));
    return urls[index].originalURL;
  }
  return null;
}
