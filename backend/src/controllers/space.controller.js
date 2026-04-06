import { Space, Location } from '../models/index.js';

export async function getSpaces(req, res, next) {
	try {
		const spaces = await Space.findAll({
			include: [{ model: Location, as: 'location' }],
			order: [['id', 'ASC']]
		});
		res.json(spaces);
	} catch (error) {
		next(error);
	}
}

export async function getSpaceById(req, res, next) {
	try {
		const space = await Space.findByPk(req.params.id, {
			include: [{ model: Location, as: 'location' }]
		});
		if (!space) {
			return res.status(404).json({ message: 'Space not found' });
		}
		res.json(space);
	} catch (error) {
		next(error);
	}
}
