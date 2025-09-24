/* Versão 1.0 */
let map;
let originMarker, destinationMarker;
let routeControl;

function initMap(mapId) {
    if (map) map.remove(); // Evita duplicação se a função for chamada novamente

    map = L.map(mapId).setView([-23.5505, -46.6333], 13); // São Paulo, por padrão

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
}

function setMarkers(origin, destination) {
    // Remove marcadores anteriores
    if (originMarker) map.removeLayer(originMarker);
    if (destinationMarker) map.removeLayer(destinationMarker);

    // Cria os ícones personalizados
    const greenIcon = L.icon({
        iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
    });

    const redIcon = L.icon({
        iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
    });

    // Adiciona marcadores de origem e destino
    originMarker = L.marker(origin, { icon: greenIcon }).addTo(map)
        .bindPopup("<b>Partida</b>").openPopup();
    destinationMarker = L.marker(destination, { icon: redIcon }).addTo(map)
        .bindPopup("<b>Destino</b>").openPopup();

    // Ajusta o zoom para mostrar ambos os marcadores
    const group = new L.featureGroup([originMarker, destinationMarker]);
    map.fitBounds(group.getBounds().pad(0.5));
}

// Instruções para trocar para Google Maps:
/*
1. Obtenha sua chave de API do Google Maps.
2. Troque o link Leaflet CDN no HTML pelo Google Maps API.
   Ex: <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap" async defer></script>
3. Troque a função `initMap` e `setMarkers` para usar a API do Google Maps.
   Ex: `const map = new google.maps.Map(document.getElementById(mapId), { center, zoom });`
   `const marker = new google.maps.Marker({ position: {lat, lng}, map, title: 'Título' });`
   `const directionsService = new google.maps.DirectionsService();`
   `const directionsRenderer = new google.maps.DirectionsRenderer();`
   `directionsRenderer.setMap(map);`
   `directionsService.route({ origin, destination, travelMode: 'DRIVING' }, (response, status) => { ... });`
*/