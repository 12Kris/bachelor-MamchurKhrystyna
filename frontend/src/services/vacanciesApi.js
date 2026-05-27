import { API_URL } from '../config/api';

const BASE_URL = `${API_URL}/api/vacancies`;

export async function fetchVacancies(keywords = 'developer', location = '', options = {}) {
  const params = new URLSearchParams({ keywords, location });
  if (options.searchMode) params.set('searchMode', String(options.searchMode));
  if (options.salary) params.set('salary', String(options.salary));
  if (options.page) params.set('page', String(options.page));
  if (options.datecreatedfrom) params.set('datecreatedfrom', options.datecreatedfrom);

  const response = await fetch(`${BASE_URL}?${params}`);
  if (!response.ok) throw new Error('Failed to fetch vacancies');
  return response.json();
}

export async function fetchVacancyById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) throw new Error('Failed to fetch vacancy');
  return response.json();
}

export async function fetchFullDescription(id) {
  const response = await fetch(`${BASE_URL}/${id}/full`);
  if (!response.ok) return null;
  const data = await response.json();
  return data.description || null;
}
