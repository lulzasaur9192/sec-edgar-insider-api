
const axios = require('axios');

const API_BASE = process.env.SEC_EDGAR_API_URL || 'https://sec-edgar-insider-alerts-production.up.railway.app';
const API_KEY = process.env.RAPIDAPI_KEY;

async function getRecentTrades(limit = 10) {
  const response = await axios.get(`${API_BASE}/trades`, {
    params: { limit },
    headers: { 'X-RapidAPI-Key': API_KEY }
  });
  return response.data;
}

async function getCompanyTrades(ticker) {
  const response = await axios.get(`${API_BASE}/trades/${ticker}`, {
    headers: { 'X-RapidAPI-Key': API_KEY }
  });
  return response.data;
}

module.exports = { getRecentTrades, getCompanyTrades };
