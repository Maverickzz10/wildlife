document.addEventListener('DOMContentLoaded', async () => {
    const listElement = document.getElementById('animal-list');
    if (!listElement) return;

    try {
        const response = await fetch('data/animals.json');
        const animals = await response.json();

        listElement.innerHTML = animals.map(animal => `
            <article class="card">
                <img src="images/${animal.image}" alt="${animal.name}" loading="lazy">
                <div class="card-content">
                    <h3>${animal.name}</h3>
                    <p>${animal.description}</p>
                    <a href="animal-detail.html?id=${animal.id}" class="btn">Learn More</a>
                </div>
            </article>
        `).join('');
    } catch (err) {
        listElement.innerHTML = '<p>Could not load animals. Please try again later.</p>';
    }
});