/* Versão 1.0 */
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa o modo escuro/claro
    const themeSwitcher = document.getElementById('theme-switcher');
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        themeSwitcher.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeSwitcher.innerHTML = '<i class="fas fa-moon"></i>';
    }

    if (themeSwitcher) {
        themeSwitcher.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeSwitcher.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeSwitcher.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });
    }
});