export function SpaceList({ spaces, selectedSpaceId, onSelect }) {
	return (
		<div className="grid">
			{spaces.map((space) => (
				<article className={`card ${selectedSpaceId === space.id ? 'selected' : ''}`} key={space.id}>
					<h3>{space.name}</h3>
					<p className="muted">{space.location?.name}</p>
					<p>Capacity: {space.capacity}</p>
					<p>{space.description || 'No description provided.'}</p>
					<button onClick={() => onSelect(space)}>
						{selectedSpaceId === space.id ? 'Selected' : 'Reserve this space'}
					</button>
				</article>
			))}
		</div>
	);
}
