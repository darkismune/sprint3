/* Versão 1.0 */
document.addEventListener('DOMContentLoaded', () => {
    // Lógica para a tela de dashboard do passageiro
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== 'rider') {
        window.location.href = '/'; // Redireciona se não for um passageiro logado
        return;
    }

    const myRequestsList = document.getElementById('my-requests-list');

    // Skeleton loading
    const skeletonHTML = '<div class="ride-card skeleton"><p class="skeleton-text"></p><p class="skeleton-text"></p></div>';
    myRequestsList.innerHTML = skeletonHTML.repeat(2);

    // Fetch ride requests made by the current user
    const requests = JSON.parse(localStorage.getItem('rideRequests')) || [];
    const myRequests = requests.filter(req => req.riderId === currentUser.id);

    // Simulate network delay
    setTimeout(() => {
        if (myRequests.length > 0) {
            myRequestsList.innerHTML = '';
            myRequests.forEach(req => {
                const ride = JSON.parse(localStorage.getItem('rides')).find(r => r.id === req.rideId);
                const card = createRideCard(ride, 'rider');
                myRequestsList.appendChild(card);
            });
        } else {
            myRequestsList.innerHTML = '<p>Você ainda não solicitou nenhuma carona.</p>';
        }
    }, 1000);
});