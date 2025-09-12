// utils/api.ts
const API_URL = import.meta.env.MODE === 'production'
  ? import.meta.env.VITE_API_PRODUCTION_URL
  : import.meta.env.VITE_API_TEST_URL;

export default API_URL;
