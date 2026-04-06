import { Link, Route, Routes } from 'react-router-dom';
import { SpacesPage } from './pages/SpacesPage.jsx';
import { ReservationsPage } from './pages/ReservationsPage.jsx';

export default function App() {
	return (
		<div className="app-shell">
			<header className="topbar">
				<h1>Workspace Reservation System</h1>
				<nav>
					<Link to="/">Spaces</Link>
					<Link to="/reservas">Reservations</Link>
				</nav>
			</header>
			<main className="page-content">
				<Routes>
					<Route path="/" element={<SpacesPage />} />
					<Route path="/reservas" element={<ReservationsPage />} />
				</Routes>
			</main>
		</div>
	);
}
