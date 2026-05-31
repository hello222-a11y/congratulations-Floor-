const confettiWrapper = document.getElementById('confetti');
// Colores festivos
const colors = ['#ff4d6d', '#ff758f', '#ffb3c1', '#7209b7', '#4cc9f0', '#ffb703'];

function createConfetti() {
    // Genera 60 papelitos aleatorios
    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Posición horizontal aleatoria
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Tiempos aleatorios para que caigan de forma natural
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        // Formas aleatorias (algunos redondos, otros cuadrados)
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        }
        
        confettiWrapper.appendChild(confetti);
    }
}

// Activar cuando cargue la página
window.onload = createConfetti;