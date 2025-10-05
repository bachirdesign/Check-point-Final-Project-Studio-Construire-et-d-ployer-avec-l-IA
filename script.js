const sampleMovies = [
	{ id: 'm1', title: 'Nightfall Echoes', rating: 'PG-13', poster: 'https://picsum.photos/300/450?random=1' },
	{ id: 'm2', title: 'Solar Drift', rating: 'PG', poster: 'https://picsum.photos/300/450?random=2' },
	{ id: 'm3', title: 'The Quiet Shore', rating: 'R', poster: 'https://picsum.photos/300/450?random=3' },
	{ id: 'm4', title: 'Neon Horizon', rating: 'PG-13', poster: 'https://picsum.photos/300/450?random=4' },
	{ id: 'm5', title: 'Echoes of Tomorrow', rating: 'PG', poster: 'https://picsum.photos/300/450?random=5' },
	{ id: 'm6', title: 'Last Light', rating: 'R', poster: 'https://picsum.photos/300/450?random=6' }
];

const moviesGrid = document.getElementById('movies-grid');
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');

function createMovieCard(movie){
	const card = document.createElement('article');
	card.className = 'movie-card';
	card.id = `card-${movie.id}`;

	const img = document.createElement('img');
	img.className = 'poster';
	img.src = movie.poster;
	img.alt = `${movie.title} - affiche`;
	img.id = `poster-${movie.id}`;

	const body = document.createElement('div');
	body.className = 'movie-body';

	const h3 = document.createElement('h3');
	h3.className = 'movie-title';
	h3.textContent = movie.title;
	h3.id = `title-${movie.id}`;

	const meta = document.createElement('div');
	meta.className = 'movie-meta';

	const badge = document.createElement('span');
	badge.className = 'badge';
	badge.textContent = movie.rating;
	badge.id = `rating-${movie.id}`;

	const actions = document.createElement('div');
	actions.className = 'movie-actions';

	const playBtn = document.createElement('button');
	playBtn.className = 'btn-play';
	playBtn.textContent = 'Regarder';
	playBtn.id = `play-${movie.id}`;
	playBtn.addEventListener('click',()=>{
		// Exécution simple pour démonstration
		window.alert(`Ouverture: ${movie.title}`);
	});

	actions.appendChild(playBtn);

	meta.appendChild(badge);
	meta.appendChild(actions);

	body.appendChild(h3);
	body.appendChild(meta);

	card.appendChild(img);
	card.appendChild(body);

	return card;
}

function renderMovies(list){
	moviesGrid.innerHTML = '';
	if(list.length === 0){
		const empty = document.createElement('p');
		empty.textContent = 'Aucun film trouvé.';
		empty.style.color = 'var(--muted)';
		moviesGrid.appendChild(empty);
		return;
	}
	const frag = document.createDocumentFragment();
	list.forEach(m=>frag.appendChild(createMovieCard(m)));
	moviesGrid.appendChild(frag);
}

function performSearch(){
	const q = searchInput.value.trim().toLowerCase();
	if(!q){ renderMovies(sampleMovies); return; }
	const filtered = sampleMovies.filter(m=> m.title.toLowerCase().includes(q) || m.rating.toLowerCase().includes(q));
	renderMovies(filtered);
}

searchButton.addEventListener('click',performSearch);
searchInput.addEventListener('keydown',(e)=>{ if(e.key === 'Enter') performSearch(); });

// initial render
renderMovies(sampleMovies);

