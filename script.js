document.addEventListener('DOMContentLoaded', function() {
    
    // Coordenadas de Tuxtla Gutiérrez, Chiapas
    const tuxtlaCoords = [16.753, -93.115];

    var map = L.map('map-background', {
        center: tuxtlaCoords, 
        zoom: 13,
        zoomControl: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        touchZoom: false,
        dragging: false,
        boxZoom: false,
        keyboard: false,
        attributionControl: false
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
    }).addTo(map);

    // Animación suave del mapa
    let lat = tuxtlaCoords[0];
    const panSpeed = 0.00005;

    function animateMap() {
        lat -= panSpeed; 
        map.panTo(new L.LatLng(lat, tuxtlaCoords[1]), {
            animate: false 
        });
        requestAnimationFrame(animateMap); 
    }
    animateMap();
});