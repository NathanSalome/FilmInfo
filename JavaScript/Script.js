function handleSearch(event) {
    event.preventDefault(); // evite chargement de la page
    searchMovie();
    return false;
}

function searchMovie() {
    let input = document.getElementById("search").value;

    let url = "https://www.omdbapi.com/?t=" + input + "&apikey=ad8d9532";

    fetch(url)
        .then(response => response.json())
        .then(data => {
            let search = document.getElementById("contenu");
            
            search.innerHTML = `
                <div class="img-film">
                    <img class="img-film" src="${data.Poster}" alt="Affiche du film ${data.Title}">
                </div>
                <div class="info">
                    <h1>Titre : ${data.Title}</h1>
                    <p><strong>Genre :</strong> ${data.Genre}</p>
                    <p><strong>Réalisé :</strong> ${data.Released}</p>
                    <p><strong>Directeur :</strong> ${data.Director}</p>
                    <p><strong>Acteurs :</strong> ${data.Actors}</p>
                    <p><strong>Langue :</strong> ${data.Language}</p>
                    <p><strong>Awards :</strong> ${data.Awards}</p>
                    <p><strong>durée :</strong> ${data.Runtime}ute</p>
                </div>
                <div class="Plot">
                    <h2>Résumée : </h2>
                    <p>${data.Plot}</p>
                </div>
                `
                
        })
        .catch(error => {
            console.error("Erreur :", error);
        });
}