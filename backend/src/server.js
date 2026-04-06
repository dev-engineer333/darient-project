import { createApp } from './app.js';
import { sequelize } from './config/db.js';
import { env } from './config/env.js';
import './models/index.js';
import { Location, Space } from './models/index.js';

async function seedIfEmpty() {
	const locationCount = await Location.count();
	if (locationCount > 0) {
		return;
	}

	const downtown = await Location.create({
		name: 'Downtown Hub',
		latitude: 8.9824,
		longitude: -79.5199
	});

	const west = await Location.create({
		name: 'West Campus',
		latitude: 8.995,
		longitude: -79.52
	});

	await Space.bulkCreate([
		{
			locationId: downtown.id,
			name: 'Meeting Room A',
			reference: 'Floor 2',
			capacity: 6,
			description: 'Small room for quick meetings'
		},
		{
			locationId: downtown.id,
			name: 'Shared Workspace 1',
			reference: 'Open Area',
			capacity: 12,
			description: 'Open desks with power and Wi-Fi'
		},
		{
			locationId: west.id,
			name: 'Meeting Room B',
			reference: 'Floor 1',
			capacity: 10,
			description: 'Conference room with a TV'
		}
	]);
}

async function start() {
	await sequelize.authenticate();
	await sequelize.sync();
	await seedIfEmpty();

	const app = createApp();
	app.listen(env.port, () => {
		console.log(`Backend running on http://localhost:${env.port}`);
	});
}

start().catch((error) => {
	console.error('Failed to start backend:', error);
	process.exit(1);
});
