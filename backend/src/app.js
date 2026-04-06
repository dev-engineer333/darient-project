import express from 'express';
import cors from 'cors';
import { apiKeyAuth } from './middleware/apiKeyAuth.js';
import { errorHandler } from './middleware/errorHandler.js';
import spaceRoutes from './routes/space.routes.js';
import reservationRoutes from './routes/reservation.routes.js';

export function createApp() {
	const app = express();

	app.use(cors());
	app.use(express.json());

	app.get('/health', (req, res) => {
		res.json({ status: 'ok' });
	});

	app.use(apiKeyAuth);
	app.use('/espacios', spaceRoutes);
	app.use('/reservas', reservationRoutes);

	app.use((req, res) => {
		res.status(404).json({ message: 'Route not found' });
	});

	app.use(errorHandler);

	return app;
}
