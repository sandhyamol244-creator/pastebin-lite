'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [content, setContent] = useState('');
  const [expiry, setExpiry] = useState('3600');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!content.trim()) {
      alert('Paste cannot be empty');
      return;
    }

    const res = await fetch('/api/paste', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, expiry }),
    });

    const data = await res.json();
    if (data.id) router.push(`/p/${data.id}`);
  }

  return (
    <main style={{ maxWidth: 600, margin: '50px auto' }}>
      <h1>Create Paste</h1>

      <textarea
        rows={12}
        style={{ width: '100%', padding: 10 }}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Paste your text here..."
      />

      <select
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
        style={{ width: '100%', marginTop: 10 }}
      >
        <option value="300">5 minutes</option>
        <option value="3600">1 hour</option>
        <option value="86400">1 day</option>
        <option value="0">Never expire</option>
      </select>

      <button onClick={handleSubmit} style={{ marginTop: 10 }}>
        Create Paste
      </button>
    </main>
  );
}
