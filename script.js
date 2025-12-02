const API_URL = 'http://localhost:3000/movies';

const movieListDiv = document.getElementById('movie-list');
const searchInput = document.getElementById('search-input');
const form = document.getElementById('add-movie-form');
let allMovies = [];

// Render Movies
function renderMovies(moviesToDisplay) {
  movieListDiv.innerHTML = '';

  if (moviesToDisplay.length === 0) {
    movieListDiv.innerHTML = '<p>No movies found.</p>';
    return;
  }

  moviesToDisplay.forEach(movie => {
    const movieElement = document.createElement('div');
    movieElement.classList.add('movie-item');
    
    movieElement.innerHTML = `
      <p><strong>${movie.title}</strong> (${movie.year}) - ${movie.genre}</p>
      <div class="movie-buttons">
        <button onclick="editMoviePrompt('${movie.id}', '${movie.title}', ${movie.year}, '${movie.genre}')">Edit</button>
        <button onclick="deleteMovie('${movie.id}')">Delete</button>
      </div>
    `;

    movieListDiv.appendChild(movieElement);
  });
}

// Fetch movies
function fetchMovies() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      allMovies = data;
      renderMovies(allMovies);
    })
    .catch(err => console.error(err));
}

fetchMovies();

// Search
searchInput.addEventListener('input', () => {
  const search = searchInput.value.toLowerCase();

  const filtered = allMovies.filter(movie =>
    movie.title.toLowerCase().includes(search) ||
    movie.genre.toLowerCase().includes(search)
  );

  renderMovies(filtered);
});

// Add movie
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const newMovie = {
    title: document.getElementById('title').value,
    genre: document.getElementById('genre').value,
    year: Number(document.getElementById('year').value)
  };

  fetch(API_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(newMovie)
  })
  .then(() => {
    form.reset();
    fetchMovies();
  });
});

// EDIT
function editMoviePrompt(id, title, year, genre) {
  const newTitle = prompt("New Title:", title);
  const newYear = prompt("New Year:", year);
  const newGenre = prompt("New Genre:", genre);

  if (!newTitle || !newYear || !newGenre) return;

  const updatedMovie = {
    title: newTitle,
    year: Number(newYear),
    genre: newGenre
  };

  fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(updatedMovie)
  })
  .then(() => fetchMovies());
}

// DELETE
function deleteMovie(id) {
  if (!confirm("Are you sure?")) return;

  fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })
  .then(() => fetchMovies());
}
