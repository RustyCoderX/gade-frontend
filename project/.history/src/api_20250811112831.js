const API_URL = import.meta.env.VITE_API_URL;

export async function fetchData(endpoint) {
  const response = await fetch(`${API_URL}/${endpoint}`);
  return response.json();
}
