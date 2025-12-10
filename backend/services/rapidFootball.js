// backend/services/rapidFootball.js
const axios = require('axios');
const NodeCache = require('node-cache');

const cache = new NodeCache({ stdTTL: 60 * 5 }); // 5 minutes
const HOST = process.env.RAPIDAPI_HOST;
const KEY = process.env.RAPIDAPI_KEY;

const instance = axios.create({
  baseURL: `https://${HOST}`,
  headers: {
    'x-rapidapi-key': KEY,
    'x-rapidapi-host': HOST,
  },
  timeout: 10000,
});

async function searchPlayers(name) {
  if (!name) return [];
  const key = `search:${name.toLowerCase()}`;
  const c = cache.get(key);
  if (c) return c;
  const res = await instance.get(`/football-players-search?search=${encodeURIComponent(name)}`);
  if (res.data && res.data.status === 'success') {
    const suggestions = (res.data.response && res.data.response.suggestions) || [];
    cache.set(key, suggestions);
    return suggestions;
  }
  return [];
}

async function getPlayerDetail(playerId) {
  const key = `detail:${playerId}`;
  const c = cache.get(key);
  if (c) return c;
  const res = await instance.get(`/football-get-player-detail?playerid=${encodeURIComponent(playerId)}`);
  if (res.data && res.data.status === 'success') {
    const detail = (res.data.response && res.data.response.detail) || [];
    cache.set(key, detail);
    return detail;
  }
  return null;
}

async function getPlayerImage(playerId) {
  const key = `photo:${playerId}`;
  const c = cache.get(key);
  if (c) return c;
  const res = await instance.get(`/football-get-player-logo?playerid=${encodeURIComponent(playerId)}`);
  if (res.data && res.data.status === 'success') {
    const url = (res.data.response && res.data.response.url) || null;
    cache.set(key, url);
    return url;
  }
  return null;
}

module.exports = { searchPlayers, getPlayerDetail, getPlayerImage };
