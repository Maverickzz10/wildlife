function initMap() {
    const status = document.getElementById('map-status');
    const display = document.getElementById('user-location');

    if (!navigator.geolocation) {
        status.textContent = 'Geolocation is not supported by your browser';
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            display.textContent = `You are at: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
            // In a real app, you'd initialize Leaflet or Google Maps here
            console.log("Plotting user at centre...");
        },
        () => {
            status.textContent = 'Unable to retrieve your location';
        }
    );
}

if (document.getElementById('map-container')) {
    initMap();
}