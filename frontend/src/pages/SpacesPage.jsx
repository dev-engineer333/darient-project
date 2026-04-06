import { useEffect, useState } from 'react';
import { getSpaces } from '../api/spaces';
import { createReservation } from '../api/reservations';
import { SpaceList } from '../components/SpaceList';
import { ReservationForm } from '../components/ReservationForm';

export function SpacesPage() {
	const [spaces, setSpaces] = useState([]);
	const [selectedSpace, setSelectedSpace] = useState(null);
	const [loading, setLoading] = useState(true);
	const [submitting, setSubmitting] = useState(false);
	const [message, setMessage] = useState('');
	const [error, setError] = useState('');

	useEffect(() => {
		async function loadSpaces() {
			try {
				setLoading(true);
				const data = await getSpaces();
				setSpaces(data);
				setSelectedSpace(data[0] || null);
			} catch (loadError) {
				setError(loadError.message);
			} finally {
				setLoading(false);
			}
		}

		loadSpaces();
	}, []);

	async function handleCreateReservation(payload) {
		setMessage('');
		setError('');
		setSubmitting(true);
		try {
			await createReservation(payload);
			setMessage('Reservation created successfully.');
		} catch (submitError) {
			setError(submitError.message);
			throw submitError;
		} finally {
			setSubmitting(false);
		}
	}

	if (loading) {
		return <p>Loading spaces...</p>;
	}

	return (
		<div className="stack">
			<section>
				<h2>Available spaces</h2>
				{error ? <p className="error">{error}</p> : null}
				<SpaceList spaces={spaces} selectedSpaceId={selectedSpace?.id} onSelect={setSelectedSpace} />
			</section>
			<ReservationForm selectedSpace={selectedSpace} onSubmit={handleCreateReservation} submitting={submitting} />
			{message ? <p className="success">{message}</p> : null}
		</div>
	);
}
