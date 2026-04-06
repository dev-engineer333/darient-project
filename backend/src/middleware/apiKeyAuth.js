import { env } from '../config/env.js';

export function apiKeyAuth(req, res, next) {
	const apiKey = req.header('x-api-key');
	if (!apiKey || apiKey !== env.apiKey) {
		return res.status(401).json({ message: 'Invalid or missing API key' });
	}
	next();
}
