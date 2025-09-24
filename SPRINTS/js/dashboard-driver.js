/* Versão 1.0 */
document.addEventListener('DOMContentLoaded', () => {
    // Lógica para a tela de dashboard do motorista
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== 'driver') {
        window.location.href = '/'; // Redireciona se não for um motorista logado
        return;
    }

    const createdRidesList = document.getElementById('created-rides-list');
    const rideRequestsList = document.getElementById('ride-requests-list');
    
    // Skeleton loading
    const skeletonHTML = '<div class="ride-card skeleton"><p class="skeleton-text"></p><p class="skeleton-text"></p></div>';
    createdRidesList.innerHTML = skeletonHTML.repeat(3);

    // Fetch rides created by the current user
    const rides = JSON.parse(localStorage.getItem('rides')) || [];
    const myRides = rides.filter(ride => ride.driverId === currentUser.id);

    // Simulate network delay
    setTimeout(() => {
        if (myRides.length > 0) {
            createdRidesList.innerHTML = '';
            myRides.forEach(ride => {
                const card = createRideCard(ride, 'driver');
                createdRidesList.appendChild(card);
            });
        } else {
            createdRidesList.innerHTML = '<p>Você ainda não criou nenhuma carona.</p>';
        }

        // Fetch ride requests (simplificado para o motorista)
        const requests = JSON.parse(localStorage.getItem('rideRequests')) || [];
        const myRequests = requests.filter(req => myRides.some(ride => ride.id === req.rideId));
        
        if (myRequests.length > 0) {
            rideRequestsList.innerHTML = '';
            myRequests.forEach(req => {
                const listItem = document.createElement('li');
                listItem.classList.add('request-item');
                listItem.innerHTML = `
                    <span>Pedido de ${req.riderName} para a carona ${req.rideId.slice(0, 5)}...</span>
                    <div>
                        <button class="btn btn-primary btn-sm accept-btn" data-request-id="${req.id}">Aceitar</button>
                        <button class="btn btn-danger btn-sm reject-btn" data-request-id="${req.id}">Rejeitar</button>
                    </div>
                `;
                rideRequestsList.appendChild(listItem);
            });
        } else {
            rideRequestsList.innerHTML = '<p>Nenhum pedido de carona recebido.</p>';
        }

    }, 1000); // 1 segundo de delay
});