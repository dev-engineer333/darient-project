import { Location } from './location.js';
import { Space } from './space.js';
import { Reservation } from './reservation.js';

Location.hasMany(Space, { foreignKey: 'locationId', as: 'spaces' });
Space.belongsTo(Location, { foreignKey: 'locationId', as: 'location' });

Space.hasMany(Reservation, { foreignKey: 'spaceId', as: 'reservations' });
Reservation.belongsTo(Space, { foreignKey: 'spaceId', as: 'space' });

Location.hasMany(Reservation, { foreignKey: 'locationId', as: 'reservations' });
Reservation.belongsTo(Location, { foreignKey: 'locationId', as: 'location' });

export { Location, Space, Reservation };
