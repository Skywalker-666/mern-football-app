import React, { useEffect, useRef, useState } from 'react';
import API from '../api';

function useDebounce(value, delay = 300) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

export default function PlayerSearch({ onSelect }) {
  const [q, setQ] = useState('');
  const debounced = useDebounce(q, 300);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    if (!debounced || debounced.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    setLoading(true);
    API.get(`/api/external/search?q=${encodeURIComponent(debounced)}`)
      .then(res => {
        if (!mounted.current) return;
        setSuggestions(res.data.suggestions || []);
      })
      .catch(err => {
        console.error(err);
      })
      .finally(() => { if (mounted.current) setLoading(false); });
  }, [debounced]);

  return (
    <div style={{ position: 'relative', maxWidth: 480 }}>
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Search player, e.g. Lionel Messi"
        style={{ width: '100%', padding: '8px 12px' }}
      />
      {loading && <div style={{ position: 'absolute', right: 8, top: 8 }}>...</div>}
      {suggestions.length > 0 && (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, border: '1px solid #ddd', position: 'absolute', width: '100%', background: '#fff', zIndex: 10 }}>
          {suggestions.map(s => (
            <li key={s.id} style={{ padding: 8, cursor: 'pointer' }} onClick={() => { onSelect(s); setSuggestions([]); }}>
              <strong>{s.name}</strong> <span style={{ color: '#666' }}>— {s.teamName}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
