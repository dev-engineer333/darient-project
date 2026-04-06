export function ReservationTable({ reservations, onDelete, deletingId }) {
	if (!reservations.length) {
		return <p className="card">No reservations yet.</p>;
	}

	return (
		<div className="card table-card">
			<table>
				<thead>
					<tr>
						<th>ID</th>
						<th>Space</th>
						<th>Email</th>
						<th>Date</th>
						<th>Time</th>
						<th></th>
					</tr>
				</thead>
				<tbody>
					{reservations.map((reservation) => (
						<tr key={reservation.id}>
							<td>{reservation.id}</td>
							<td>{reservation.space?.name || reservation.spaceId}</td>
							<td>{reservation.clientEmail}</td>
							<td>{reservation.reservationDate}</td>
							<td>
								{reservation.startTime} - {reservation.endTime}
							</td>
							<td>
								<button
									onClick={() => onDelete(reservation.id)}
									disabled={deletingId === reservation.id}
								>
									{deletingId === reservation.id ? 'Deleting...' : 'Delete'}
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
