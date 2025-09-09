import React from 'react';

export default function URLList({ urls }) {
  const copyToClipboard = shortURL => {
    navigator.clipboard.writeText(shortURL);
    alert('Copied to clipboard!');
  };

  return (
    <div className="mt-4">
      {urls.map(u => (
        <div key={u.shortId} className="flex justify-between items-center border p-2 mb-2">
          <a href={`/${u.shortId}`} target="_blank" rel="noopener noreferrer">
            {window.location.origin}/{u.shortId}
          </a>
          <div>
            <span className="mr-4">Clicks: {u.clicks}</span>
            <button
              onClick={() => copyToClipboard(`${window.location.origin}/${u.shortId}`)}
              className="bg-green-500 text-white px-2 py-1"
            >
              Copy
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
