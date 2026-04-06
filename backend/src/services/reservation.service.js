import { Op } from 'sequelize';
import { Reservation, Space } from '../models/index.js';
import { AppError } from '../utils/errors.js';
import { getWeekRange, hasTimeConflict, isValidDate, isValidTime, toMinutes } from '../utils/time.js';

function validateReservationInput(payload) {
	const { spaceId, clientEmail, reservationDate, startTime, endTime } = payload;

	if (!spaceId || !clientEmail || !reservationDate || !startTime || !endTime) {
		throw new AppError(400, 'spaceId, clientEmail, reservationDate, startTime and endTime are required');
	}

	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
		throw new AppError(400, 'clientEmail must be a valid email');
	}

	if (!isValidDate(reservationDate)) {
		throw new AppError(400, 'reservationDate must use YYYY-MM-DD format');
	}

	if (!isValidTime(startTime) || !isValidTime(endTime)) {
		throw new AppError(400, 'startTime and endTime must use HH:mm format');
	}

	if (toMinutes(startTime) >= toMinutes(endTime)) {
		throw new AppError(400, 'startTime must be earlier than endTime');
	}
}

export async function listReservations({ page = 1, pageSize = 10 }) {
	const currentPage = Math.max(Number(page) || 1, 1);
	const size = Math.max(Number(pageSize) || 10, 1);
	const offset = (currentPage - 1) * size;

	const { rows, count } = await Reservation.findAndCountAll({
		include: [{ model: Space, as: 'space' }],
		order: [
			['reservationDate', 'ASC'],
			['startTime', 'ASC']
		],
		limit: size,
		offset
	});

	return {
		data: rows,
		meta: {
			page: currentPage,
			pageSize: size,
			total: count,
			totalPages: Math.max(Math.ceil(count / size), 1)
		}
	};
}

export async function createReservation(payload) {
	validateReservationInput(payload);

	const space = await Space.findByPk(payload.spaceId);
	if (!space) {
		throw new AppError(404, 'Space not found');
	}

	const sameDayReservations = await Reservation.findAll({
		where: {
			spaceId: payload.spaceId,
			reservationDate: payload.reservationDate
		}
	});

	const conflict = sameDayReservations.some((reservation) =>
		hasTimeConflict(payload.startTime, payload.endTime, reservation.startTime, reservation.endTime)
	);

	if (conflict) {
		throw new AppError(409, 'Reservation conflicts with an existing reservation for this space');
	}

	const { start, end } = getWeekRange(payload.reservationDate);
	const weeklyCount = await Reservation.count({
		where: {
			clientEmail: payload.clientEmail,
			reservationDate: {
				[Op.between]: [start, end]
			}
		}
	});

	if (weeklyCount >= 3) {
		throw new AppError(409, 'Client already has the maximum of 3 reservations for this week');
	}

	const reservation = await Reservation.create({
		...payload,
		locationId: space.locationId
	});

	return reservation;
}

export async function deleteReservation(id) {
	const reservation = await Reservation.findByPk(id);
	if (!reservation) {
		throw new AppError(404, 'Reservation not found');
	}
	await reservation.destroy();
}
