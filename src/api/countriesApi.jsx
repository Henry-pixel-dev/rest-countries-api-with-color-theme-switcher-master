import axios from 'axios';

const api = axios.create({
  baseURL: 'https://restcountries.com/v3.1', // your JSON Server
  timeout: 5000,                   // fail if > 5s
  headers: { 'Content-Type': 'application/json' },
});

export default api;