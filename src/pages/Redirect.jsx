import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { incrementClick } from '../utils/helpers';

export default function Redirect() {
  const { shortId } = useParams();

  useEffect(() => {
    const url = incrementClick(shortId);
    if (url) {
      window.location.href = url;
    } else {
      alert('URL not found!');
    }
  }, [shortId]);

  return <div>Redirecting...</div>;
}
