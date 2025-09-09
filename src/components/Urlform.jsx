import React, { useState } from 'react';
import { generateShortId, saveURL } from '../utils/helpers';

export default function URLForm({ onAdd }) {
  const [url, setUrl] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!url) return;

    const shortId = generateShortId();
    const newURL = {
      originalURL: url,
      shortId,
      clicks: 0,
      createdAt: new Date().toLocaleString()
    };

    saveURL(newURL);
    onAdd(newURL);
    setUrl('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="url"
        value={url}
        placeholder="Enter URL"
        onChange={e => setUrl(e.target.value)}
        required
        className="border p-2 flex-1"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2">
        Shorten
      </button>
    </form>
  );
}
