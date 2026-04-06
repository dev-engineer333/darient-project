import test from 'node:test';
import assert from 'node:assert/strict';
import { env } from '../src/config/env.js';
import { sequelize } from '../src/config/db.js';
import { createApp } from '../src/app.js';
import { Location, Reservation, Space } from '../src/models/index.js';

env.apiKey = 'test-api-key';

let server;
let baseUrl;

test.before(async () => {
	await sequelize.sync({ force: true });
	const location = await Location.create({ name: 'Test Site', latitude: 1, longitude: 1 });
	await Space.create({
		locationId: location.id,
		name: 'Room 1',
		capacity: 4,
		description: 'Test room'
	});

	server = createApp().listen(0);
	const address = server.address();
	baseUrl = `http://127.0.0.1:${address.port}`;
});

test.after(async () => {
	await new Promise((resolve) => server.close(resolve));
	await sequelize.close();
});

test('POST /reservas rejects conflicts with status 409', async () => {
	const headers = {
		'Content-Type': 'application/json',
		'x-api-key': env.apiKey
	};

	const first = await fetch(`${baseUrl}/reservas`, {
		method: 'POST',
		headers,
		body: JSON.stringify({
			spaceId: 1,
			clientEmail: 'person@example.com',
			reservationDate: '2026-04-08',
			startTime: '09:00',
			endTime: '10:00'
		})
	});

	assert.equal(first.status, 201);

	const second = await fetch(`${baseUrl}/reservas`, {
		method: 'POST',
		headers,
		body: JSON.stringify({
			spaceId: 1,
			clientEmail: 'other@example.com',
			reservationDate: '2026-04-08',
			startTime: '09:30',
			endTime: '10:30'
		})
	});

	assert.equal(second.status, 409);
	const body = await second.json();
	assert.match(body.message, /conflicts/i);
	assert.equal(await Reservation.count(), 1);
});
