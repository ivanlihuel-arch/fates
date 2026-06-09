// Datos de ejemplo de películas
const content = [
    {
        title: "Interstellar",
        year: 2014,
        rating: 8.7,
        image: "https://i.blogs.es/d4c0bf/interstellar_sky/450_1000.jpg",
        genre: "Sci-Fi",
        type: "Película",
        trailer: "zSWdZVtXT7E"
    },
    {
        title: "Attack on Titan",
        year: 2013,
        rating: 9.1,
        image: "https://static.wikia.nocookie.net/shingeki-no-kyojin/images/5/53/Primera_temporada_%28parte_1%29.png/revision/latest?cb=20181015211526&path-prefix=es",
        genre: "Acción/Fantasía",
        type: "Anime",
        trailer: "MGRm4IzK1SQ"
    },
    {
        title: "Breaking Bad",
        year: 2008,
        rating: 9.5,
        image: "https://m.media-amazon.com/images/M/MV5BMzU5ZGYzNmQtMTdhYy00OGRiLTg0NmQtYjVjNzliZTg1ZGE4XkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg",
        genre: "Drama/Crimen",
        type: "Serie",
        trailer: "HhesaQUpPy8"
    },
    {
        title: "Death Note",
        year: 2006,
        rating: 9.0,
        image: "https://m.media-amazon.com/images/M/MV5BYTgyZDhmMTEtZDFhNi00MTc4LTg3NjUtYWJlNGE5Mzk2NzMxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        genre: "Misterio",
        type: "Anime",
        trailer: "NlJZ-YgAt-c"
    },
    {
        title: "One Piece",
        year: 1999,
        rating: 8.9,
        image: "https://pictures.betaseries.com/fonds/poster/c4e3c83340471a04dc601593b03af464.jpg",
        genre: "Aventura/Fantasía",
        type: "Anime",
        trailer: "S8_YwFLCh4U"
    },
    {
        title: "Dragon Ball Z",
        year: 1989,
        rating: 8.8,
        image: "https://m.media-amazon.com/images/M/MV5BNmFiM2FkYTYtY2FiOS00ZWJkLTkyOTgtNmFmODI4NjcwNDgzXkEyXkFqcGc@._V1_.jpg",
        genre: "Acción/Artes Marciales",
        type: "Anime",
        trailer: "9F7f9Uf8S4M"
    },
    {
        title: "Naruto Shippuden",
        year: 2007,
        rating: 8.7,
        image: "https://m.media-amazon.com/images/M/MV5BNTk3MDA1ZjAtNTRhYS00YzNiLTgwOGEtYWRmYTQ3NjA0NTAwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        genre: "Acción/Aventura",
        type: "Anime",
        trailer: "-G96shvX_9A"
    },
    {
        title: "Demon Slayer",
        year: 2019,
        rating: 8.7,
        image: "https://m.media-amazon.com/images/M/MV5BMWU1OGEwNmQtNGM3MS00YTYyLThmYmMtN2FjYzQzNzNmNTE0XkEyXkFqcGc@._V1_.jpg",
        genre: "Fantasía/Acción",
        type: "Anime",
        trailer: "VQGCKyvzIM4"
    },
    {
        title: "Stranger Things",
        year: 2016,
        rating: 8.7,
        image: "https://pics.filmaffinity.com/stranger_things-875025085-large.jpg",
        genre: "Sci-Fi/Terror",
        type: "Serie",
        trailer: "b9EkMc79ZSU"
    },
    {
        title: "Matrix",
        year: 1999,
        rating: 8.7,
        image: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        genre: "Acción",
        type: "Película",
        trailer: "vKQi3bBA1y8"
    }
];

const movieGrid = document.getElementById('movieGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('movieModal');

let currentType = 'all';

function displayContent(items) {
    movieGrid.innerHTML = '';
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="movie-info">
                <h3>${item.title}</h3>
                <p>${item.year} • ${item.type}</p>
                <span class="rating">★ ${item.rating}</span>
            </div>
        `;
        card.addEventListener('click', () => showDetails(item));
        movieGrid.appendChild(card);
    });
}

function showDetails(item) {
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <div class="modal-details">
            <h2>${item.title}</h2>
            <p><strong>Año:</strong> ${item.year}</p>
            <p><strong>Género:</strong> ${item.genre}</p>
            <p><strong>Tipo:</strong> ${item.type}</p>
            <p><strong>Calificación:</strong> <span class="rating">★ ${item.rating}</span></p>
            <p style="margin-top:20px;">Esta es una vista detallada para <strong>${item.title}</strong>. Aquí podrías añadir una sinopsis extendida, el elenco principal, tráileres y mucha más información relevante para los fans de esta obra.</p>
            <a href="https://www.google.com/search?q=ver+${item.title.replace(/ /g, '+')}" target="_blank" class="btn-watch">Ver ahora</a>
            <div class="video-container">
                <iframe src="https://www.youtube.com/embed/${item.trailer}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
        </div>
    `;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; 
}

function filterData() {
    const term = searchInput.value.toLowerCase();
    const filtered = content.filter(item => {
        const matchesType = currentType === 'all' || item.type === currentType;
        const matchesTerm = item.title.toLowerCase().includes(term) || item.genre.toLowerCase().includes(term);
        return matchesType && matchesTerm;
    });
    displayContent(filtered);
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentType = btn.getAttribute('data-type');
        filterData();
    });
});

document.querySelector('.close-btn').addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

searchInput.addEventListener('input', filterData);
displayContent(content);