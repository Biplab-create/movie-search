
const API_KEY = "a62d8cdd"; // 👈 paste your key here
const BASE_URL = "https://www.omdbapi.com/";

// Load popular movies on page load
const popularMovies = ["Avengers", "Batman", "Spider-Man", "Inception", "Titanic", "Interstellar"];

window.onload = function () {
  loadPopularMovies();
};

async function loadPopularMovies() {
  const grid = document.getElementById("moviesGrid");
  grid.innerHTML = "";

  for (let title of popularMovies) {
    const response = await fetch(`${BASE_URL}?t=${title}&apikey=${API_KEY}`);
    const movie = await response.json();
    if (movie.Response === "True") {
      grid.innerHTML += createMovieCard(movie);
    }
  }
}

async function searchMovies() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  const grid = document.getElementById("moviesGrid");
  grid.innerHTML = "<p style='text-align:center'>Searching...</p>";

  const response = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
  const data = await response.json();

  grid.innerHTML = "";

  if (data.Response === "True") {
    data.Search.forEach(movie => {
      grid.innerHTML += createMovieCard(movie);
    });
  } else {
    grid.innerHTML = "<p style='text-align:center;color:red;'>No movies found!</p>";
  }
}

function createMovieCard(movie) {
  const poster = movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/180x260?text=No+Image";
  return `
    <div class="movie-card">
      <img src="${poster}" alt="${movie.Title}" />
      <div class="movie-info">
        <h3>${movie.Title}</h3>
        <p>⭐ ${movie.imdbRating || movie.Year}</p>
      </div>
    </div>
  `;
}

// Allow pressing Enter to search
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("searchInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") searchMovies();
  });
});