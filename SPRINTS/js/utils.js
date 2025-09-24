/* Versão 1.0 */
/**
 * Funções utilitárias.
 * Inclui o cálculo de ETA, formatação e criação de cards de carona.
 */

// Simulação de um sistema de mensagens (não persistente, apenas in-memory)
let messages = {}; // {rideId: [{sender, message, timestamp}]}

function sendMessage(rideId, sender, message) {
    if (!messages[rideId]) {
        messages[rideId] = [];
    }
    messages[rideId].push({ sender, message, timestamp: new Date() });
    return true; // Sucesso
}

function getMessages(rideId) {
    return messages[rideId] || [];
}

/**
 * Calcula a ETA com base na distância e velocidade média.
 * Para simulação, a distância é a distância euclidiana (aéreo) entre dois pontos.
 * @param {object} origin {lat, lng}
 * @param {object} destination {lat, lng}
 * @param {number} averageSpeedKmH Velocidade média em km/h.
 * @returns {number} ETA em minutos.
 */
function calculateETA(origin, destination, averageSpeedKmH = 40) {
    // Fórmula de Haversine para calcular a distância entre 2 pontos na Terra (aproximado)
    const R = 6371; // Raio da Terra em km
    const dLat = (destination.lat - origin.lat) * Math.PI / 180;
    const dLon = (destination.lng - origin.lng) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(origin.lat * Math.PI / 180) * Math.cos(destination.lat * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distanceKm = R * c;

    const etaHours = distanceKm / averageSpeedKmH;
    return Math.round(etaHours * 60); // Retorna em minutos
}

// Cria um card de carona reutilizável
function createRideCard(ride, userRole) {
    const card = document.createElement('div');
    card.classList.add('ride-card');
    card.innerHTML = `
        <h3>Carona de ${ride.originName} para ${ride.destinationName}</h3>
        <p><strong>Motorista:</strong> ${ride.driverName}</p>
        <p><strong>Carro:</strong> ${ride.carType}</p>
        <p><strong>Vagas:</strong> ${ride.capacity - ride.passengers.length} / ${ride.capacity}</p>
        <p><strong>Horário:</strong> ${ride.time} (${ride.shift})</p>
        <p><strong>ETA:</strong> ${ride.eta} minutos</p>
        <div class="actions">
            ${userRole === 'rider' ? `<a href="ride-details.html?id=${ride.id}" class="btn btn-primary">Detalhes</a>` : ''}
            ${userRole === 'driver' ? `<a href="ride-details.html?id=${ride.id}" class="btn btn-primary">Ver Pedidos</a>` : ''}
        </div>
    `;
    return card;
}