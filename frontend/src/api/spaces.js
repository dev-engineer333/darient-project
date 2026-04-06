import { apiFetch } from './client';

export function getSpaces() {
	return apiFetch('/espacios');
}
