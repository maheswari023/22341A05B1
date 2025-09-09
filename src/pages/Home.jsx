import React, { useState, useEffect } from 'react';
import URLForm from '../components/Urlform';
import URLList from '../components/Urllist';
import Analytics from '../components/Analytics';
import { getURLs } from '../utils/helpers';

export default function Home() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    setUrls(getURLs());
  }, []);

  const handleAdd = newURL => setUrls([...urls, newURL]);

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">React URL Shortener</h1>
      <URLForm onAdd={handleAdd} />
      <URLList urls={urls} />
      <Analytics urls={urls} />
    </div>
  );
}
