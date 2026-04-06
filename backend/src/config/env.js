import dotenv from 'dotenv';

dotenv.config();

export const env = {
	port: Number(process.env.PORT || 4000),
	apiKey: process.env.API_KEY || 'dev-api-key',
	dbStorage: process.env.DB_STORAGE || './database.sqlite'
};
