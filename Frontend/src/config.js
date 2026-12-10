//export const BASE_URL="http://localhost:8000/api/v1";
export const BASE_URL = `${import.meta.env.VITE_API_URL}/api/v1`;
export const token=localStorage.getItem('token')
