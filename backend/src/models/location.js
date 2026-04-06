import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';

export class Location extends Model {}

Location.init(
	{
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false
		},
		latitude: {
			type: DataTypes.FLOAT,
			allowNull: false
		},
		longitude: {
			type: DataTypes.FLOAT,
			allowNull: false
		}
	},
	{
		sequelize,
		modelName: 'Location',
		tableName: 'locations'
	}
);
