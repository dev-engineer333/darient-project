import { createReservation, deleteReservation, listReservations } from '../services/reservation.service.js';

export async function getReservations(req, res, next) {
	try {
		const result = await listReservations(req.query);
		res.json(result);
	} catch (error) {
		next(error);
	}
}

export async function postReservation(req, res, next) {
	try {
		const reservation = await createReservation(req.body);
		res.status(201).json(reservation);
	} catch (error) {
		next(error);
	}
}

export async function removeReservation(req, res, next) {
	try {
		await deleteReservation(req.params.id);
		res.json({ message: 'Reservation deleted successfully' });
	} catch (error) {
		next(error);
	}
}
