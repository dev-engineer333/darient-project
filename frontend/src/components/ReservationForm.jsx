import { useState } from 'react';

const initialState = {
	clientEmail: '',
	reservationDate: '',
	startTime: '',
	endTime: ''
};

export function ReservationForm({ selectedSpace, onSubmit, submitting }) {
	const [form, setForm] = useState(initialState);
	const [error, setError] = useState('');

	function handleChange(event) {
		const { name, value } = event.target;
		setForm((current) => ({ ...current, [name]: value }));
	}

	async function handleSubmit(event) {
		event.preventDefault();
		setError('');

		if (!selectedSpace) {
			setError('Please choose a space first.');
			return;
		}

		if (!form.clientEmail || !form.reservationDate || !form.startTime || !form.endTime) {
			setError('All fields are required.');
			return;
		}

		if (form.startTime >= form.endTime) {
			setError('Start time must be earlier than end time.');
			return;
		}

		try {
			await onSubmit({
				spaceId: selectedSpace.id,
				...form
			});
			setForm(initialState);
		} catch (submitError) {
			setError(submitError.message);
		}
	}

	return (
		<form className="card form-card" onSubmit={handleSubmit}>
			<h2>Create reservation</h2>
			<p className="muted">
				Selected space:{' '}
				<strong>{selectedSpace ? selectedSpace.name : 'None'}</strong>
			</p>
			<label>
				Client email
				<input name="clientEmail" type="email" value={form.clientEmail} onChange={handleChange} />
			</label>
			<label>
				Reservation date
				<input name="reservationDate" type="date" value={form.reservationDate} onChange={handleChange} />
			</label>
			<div className="row">
				<label>
					Start time
					<input name="startTime" type="time" value={form.startTime} onChange={handleChange} />
				</label>
				<label>
					End time
					<input name="endTime" type="time" value={form.endTime} onChange={handleChange} />
				</label>
			</div>
			{error ? <p className="error">{error}</p> : null}
			<button disabled={submitting} type="submit">
				{submitting ? 'Saving...' : 'Create reservation'}
			</button>
		</form>
	);
}
