const params = new URLSearchParams(window.location.search);
const animalId = parseInt(params.get('id'));

async function loadDetail() {
    const response = await fetch('data/animals.json');
    const animals = await response.json();
    const animal = animals.find(a => a.id === animalId);

    if (animal) {
        document.getElementById('detail-content').innerHTML = `
            <h2>${animal.name}</h2>
            <p><em>${animal.scientific}</em></p>
            <p>${animal.description}</p>
            <blockquote>Fun Fact: ${animal.fact}</blockquote>
            <button id="favBtn" onclick="toggleFavourite(${animal.id})">
                ${isFavourite(animal.id) ? '❤️ Remove from Favourites' : '🤍 Add to Favourites'}
            </button>
        `;
    }
}

function isFavourite(id) {
    const favs = JSON.parse(localStorage.getItem('favAnimals') || '[]');
    return favs.includes(id);
}

function toggleFavourite(id) {
    let favs = JSON.parse(localStorage.getItem('favAnimals') || '[]');
    if (favs.includes(id)) {
        favs = favs.filter(item => item !== id);
    } else {
        favs.push(id);
    }
    localStorage.setItem('favAnimals', JSON.stringify(favs));
    location.reload(); // Refresh button state
}

if (animalId) loadDetail();