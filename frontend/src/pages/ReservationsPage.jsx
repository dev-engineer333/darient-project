import { useEffect, useState } from 'react';
import { deleteReservation, getReservations } from '../api/reservations';
import { ReservationTable } from '../components/ReservationTable';

export function ReservationsPage() {
	const [payload, setPayload] = useState({ data: [], meta: { page: 1, totalPages: 1 } });
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [deletingId, setDeletingId] = useState(null);

	async function load(page) {
		try {
			setLoading(true);
			setError('');
			const data = await getReservations(page, 10);
			setPayload(data);
		} catch (loadError) {
			setError(loadError.message);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		load(1);
	}, []);

	async function handleDelete(id) {
		try {
			setDeletingId(id);
			await deleteReservation(id);
			await load(payload.meta.page);
		} catch (deleteError) {
			setError(deleteError.message);
		} finally {
			setDeletingId(null);
		}
	}

	return (
		<div className="stack">
			<h2>Reservations</h2>
			{error ? <p className="error">{error}</p> : null}
			{loading ? <p>Loading reservations...</p> : null}
			{!loading ? (
				<>
					<ReservationTable reservations={payload.data} onDelete={handleDelete} deletingId={deletingId} />
					<div className="pagination">
						<button
							onClick={() => load(Math.max(payload.meta.page - 1, 1))}
							disabled={payload.meta.page <= 1}
						>
							Previous
						</button>
						<span>
							Page {payload.meta.page} of {payload.meta.totalPages}
						</span>
						<button
							onClick={() => load(Math.min(payload.meta.page + 1, payload.meta.totalPages))}
							disabled={payload.meta.page >= payload.meta.totalPages}
						>
							Next
						</button>
					</div>
				</>
			) : null}
		</div>
	);
}
