function searchMovie() {
    let input = document.getElementById("search").value;

    let url = "https://www.omdbapi.com/?t=" + input + "&apikey=ad8d9532";

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
        })
        .catch(error => {
            console.error("Erreur :", error);
        });
}
