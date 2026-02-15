document.getElementById("searchBtn").addEventListener("click", searchPlaces);
document.getElementById("clearBtn").addEventListener("click", clearResults);

function searchPlaces() {

    const input = document.getElementById("searchInput").value
        .toLowerCase()
        .trim();

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    if (input === "") {
        resultsDiv.innerHTML = "<h3>Please enter a keyword.</h3>";

        // 🔹 Auto scroll to results
        resultsDiv.scrollIntoView({ behavior: "smooth" });
        return;
    }

    fetch("travel_recommendation_api.json")
        .then(response => response.json())
        .then(data => {

            let resultsFound = false;

            // ===== BEACH KEYWORD =====
            if (input.includes("beach")) {
                data.beaches.slice(0, 2).forEach(beach => {
                    displayCard(beach.name, beach.imageUrl, beach.description);
                });
                resultsFound = true;
            }

            // ===== TEMPLE KEYWORD =====
            if (input.includes("temple")) {
                data.temples.slice(0, 2).forEach(temple => {
                    displayCard(temple.name, temple.imageUrl, temple.description);
                });
                resultsFound = true;
            }

            // ===== COUNTRY KEYWORD =====
            if (input.includes("country")) {
                data.countries.slice(0, 2).forEach(country => {
                    country.cities.forEach(city => {
                        displayCard(city.name, city.imageUrl, city.description);
                    });
                });
                resultsFound = true;
            }

            // ===== MATCH COUNTRY NAME =====
            data.countries.forEach(country => {
                if (input.includes(country.name.toLowerCase())) {
                    country.cities.forEach(city => {
                        displayCard(city.name, city.imageUrl, city.description);
                    });
                    resultsFound = true;
                }
            });

            if (!resultsFound) {
                resultsDiv.innerHTML = "<h3>No recommendations found.</h3>";
            }

            // 🔹 Auto scroll after results load
            resultsDiv.scrollIntoView({ behavior: "smooth" });

        })
        .catch(error => {
            console.error("Error fetching data:", error);
        });
}

function displayCard(title, imageUrl, description) {

    const resultsDiv = document.getElementById("results");

    const card = `
        <div class="card">
            <img src="${imageUrl}" alt="${title}">
            <div class="card-content">
                <h3>${title}</h3>
                <p>${description}</p>
                <button onclick="alert('Visit page coming soon!')">Visit</button>
            </div>
        </div>
    `;

    resultsDiv.innerHTML += card;
}

function clearResults() {
    document.getElementById("results").innerHTML = "";
    document.getElementById("searchInput").value = "";
}
