const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';
const API_KEY = import.meta.env.VITE_API_KEY || 'dev-api-key';

export async function apiFetch(path, options = {}) {
	const response = await fetch(`${API_BASE_URL}${path}`, {
		...options,
		headers: {
			'Content-Type': 'application/json',
			'x-api-key': API_KEY,
			...(options.headers || {})
		}
	});

	if (!response.ok) {
		const body = await response.json().catch(() => ({}));
		throw new Error(body.message || 'Request failed');
	}

	if (response.status === 204) {
		return null;
	}

	return response.json();
}
