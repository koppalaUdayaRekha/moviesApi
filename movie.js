if (!localStorage.getItem("loggedIn")) {
  window.location.href = "index.html";
}

const apiKey = "6033e4ec";

function searchMovie() {
  let movie = document.getElementById("movieName").value;

  fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(movie)}&apikey=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      let output = "";

      if (data.Response === "True") {
        data.Search.forEach(movie => {
          output += `
            <div class="movie-card">
              <img src="${movie.Poster}">
              <h3>${movie.Title}</h3>
              <p>${movie.Year}</p>
            </div>
          `;
        });
      } else {
        output = "<p>No movies found</p>";
      }

      document.getElementById("result").innerHTML = output;
    });
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}
