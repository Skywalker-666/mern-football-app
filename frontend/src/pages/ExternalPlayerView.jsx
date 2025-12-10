import React, { useState } from 'react';
import PlayerSearch from '../components/PlayerSearch';
import API from '../api';

export default function ExternalPlayerView() {
  const [player, setPlayer] = useState(null);
  const [photo, setPhoto] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSelect(suggestion) {
    setLoading(true);
    setPlayer(null);
    setPhoto('');
    try {
      const res = await API.get(`/api/external/player/${suggestion.id}`);
      const detail = res.data.detail || [];
      setPlayer({ ...suggestion, detail });
      const imgRes = await API.get(`/api/external/player/${suggestion.id}/photo`);
      setPhoto(imgRes.data.url);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch player data');
    } finally {
      setLoading(false);
    }
  }

  function renderDetail(detailArray) {
    if (!Array.isArray(detailArray)) return null;
    return (
      <ul>
        {detailArray.map((d, idx) => {
          const v = d.value || {};
          const title = d.title || d.translationKey || v.title || '';
          const value = v.fallback ?? (v.numberValue ?? v.dateValue ?? '');
          return <li key={idx}><strong>{title}:</strong> {String(value)}</li>;
        })}
      </ul>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Search Player</h2>
      <PlayerSearch onSelect={handleSelect} />
      {loading && <p>Loading player...</p>}
      {player && (
        <div style={{ marginTop: 16 }}>
          <h3>{player.name} {player.teamName ? <small>— {player.teamName}</small> : null}</h3>
          {photo && <img src={photo} alt={player.name} style={{ width: 160 }} />}
          <div style={{ marginTop: 12 }}>
            <h4>Details</h4>
            {renderDetail(player.detail)}
          </div>
        </div>
      )}
    </div>
  );
}
