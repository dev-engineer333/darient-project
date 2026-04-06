import { apiFetch } from './client';

export function getReservations(page = 1, pageSize = 10) {
	return apiFetch(`/reservas?page=${page}&pageSize=${pageSize}`);
}

export function createReservation(payload) {
	return apiFetch('/reservas', {
		method: 'POST',
		body: JSON.stringify(payload)
	});
}

export function deleteReservation(id) {
	return apiFetch(`/reservas/${id}`, {
		method: 'DELETE'
	});
}
