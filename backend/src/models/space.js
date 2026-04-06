import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';

export class Space extends Model {}

Space.init(
	{
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true
		},
		locationId: {
			type: DataTypes.INTEGER,
			allowNull: false
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false
		},
		reference: {
			type: DataTypes.STRING,
			allowNull: true
		},
		capacity: {
			type: DataTypes.INTEGER,
			allowNull: false
		},
		description: {
			type: DataTypes.TEXT,
			allowNull: true
		}
	},
	{
		sequelize,
		modelName: 'Space',
		tableName: 'spaces'
	}
);
