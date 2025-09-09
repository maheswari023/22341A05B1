import React from 'react';

export default function Analytics({ urls }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">Analytics</h2>
      {urls.map(u => (
        <div key={u.shortId} className="border p-2 mb-2">
          <p>Short URL: {window.location.origin}/{u.shortId}</p>
          <p>Original URL: {u.originalURL}</p>
          <p>Clicks: {u.clicks}</p>
          <p>Created At: {u.createdAt}</p>
        </div>
      ))}
    </div>
  );
}
