import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';

export class Reservation extends Model {}

Reservation.init(
	{
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true
		},
		spaceId: {
			type: DataTypes.INTEGER,
			allowNull: false
		},
		locationId: {
			type: DataTypes.INTEGER,
			allowNull: true
		},
		clientEmail: {
			type: DataTypes.STRING,
			allowNull: false
		},
		reservationDate: {
			type: DataTypes.STRING,
			allowNull: false
		},
		startTime: {
			type: DataTypes.STRING,
			allowNull: false
		},
		endTime: {
			type: DataTypes.STRING,
			allowNull: false
		}
	},
	{
		sequelize,
		modelName: 'Reservation',
		tableName: 'reservations'
	}
);
