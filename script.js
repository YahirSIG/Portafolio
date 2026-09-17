document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. LEAFLET MAP INITIALIZATION ---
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

    // We use OSM base map. CSS filters in styles.css will invert and theme it to dark mode.
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Animación suave del mapa (paneo continuo)
    let lat = tuxtlaCoords[0];
    const panSpeed = 0.00004;

    function animateMap() {
        lat -= panSpeed; 
        map.panTo(new L.LatLng(lat, tuxtlaCoords[1]), {
            animate: false 
        });
        requestAnimationFrame(animateMap); 
    }
    // Iniciar animación
    animateMap();


    // --- 2. SCROLL REVEAL ANIMATIONS ---
    // Intersection Observer to add 'is-visible' class to elements when they enter viewport
    const revealElements = document.querySelectorAll('.js-reveal');

    const revealOptions = {
        root: null, // viewport
        rootMargin: '0px 0px -100px 0px', // trigger slightly before it hits the bottom
        threshold: 0.1 // 10% of the element is visible
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

});