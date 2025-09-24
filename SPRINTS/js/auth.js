/* Versão 1.0 */
/**
 * Lógica de autenticação e registro.
 * Usa localStorage para simular um banco de dados de usuários.
 */
function registerUser(username, password, role) {
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Validação básica: checar se o usuário já existe
    const userExists = users.some(u => u.username === username);
    if (userExists) {
        return { success: false, message: 'Nome de usuário já existe.' };
    }

    const newUser = { username, password, role, id: Date.now().toString() };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return { success: true, message: 'Registro bem-sucedido!' };
}

function loginUser(username, password) {
    let users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        // Simula a sessão do usuário
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, user: user };
    } else {
        return { success: false, message: 'Usuário ou senha incorretos.' };
    }
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function logoutUser() {
    localStorage.removeItem('currentUser');
}

// Exportações para outros arquivos (simulado, já que não usamos módulos)
// Em um projeto real, isso seria 'export { ... }'
// As funções são acessíveis globalmente no escopo do HTML