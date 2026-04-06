export function toMinutes(time) {
	const [hours, minutes] = String(time).split(':').map(Number);
	return hours * 60 + minutes;
}

export function hasTimeConflict(newStart, newEnd, existingStart, existingEnd) {
	return toMinutes(newStart) < toMinutes(existingEnd) && toMinutes(newEnd) > toMinutes(existingStart);
}

export function getWeekRange(dateString) {
	const date = new Date(`${dateString}T00:00:00`);
	const day = date.getDay();
	const diffToMonday = day === 0 ? -6 : 1 - day;
	const start = new Date(date);
	start.setDate(date.getDate() + diffToMonday);
	const end = new Date(start);
	end.setDate(start.getDate() + 6);
	return {
		start: start.toISOString().slice(0, 10),
		end: end.toISOString().slice(0, 10)
	};
}

export function isValidDate(dateString) {
	return /^\d{4}-\d{2}-\d{2}$/.test(dateString);
}

export function isValidTime(timeString) {
	return /^([01]\d|2[0-3]):([0-5]\d)$/.test(timeString);
}
