document.addEventListener('DOMContentLoaded', () => {
    
    // --------------------------------------
    // 1. Lógica para Abrir Voiceflow con el Botón Personalizado
    // --------------------------------------
    const toggleButton = document.getElementById('chatbot-toggle');

    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            // Verifica si el objeto de Voiceflow está cargado.
            // El script de Voiceflow crea este objeto global (window.voiceflow).
            if (window.voiceflow && window.voiceflow.chat) {
                
                // 1. Oculta el botón personalizado al hacer clic
                toggleButton.style.display = 'none';

                // 2. Llama al método oficial de Voiceflow para abrir la ventana
                window.voiceflow.chat.open();

            } else {
                console.warn("Voiceflow aún no está listo. Intenta de nuevo.");
                // Opcional: Mostrar un mensaje temporal al usuario
            }
        });

        // ----------------------------------------------------
        // 2. Lógica para Reaparecer el Botón al Cerrar Voiceflow
        // ----------------------------------------------------

        // Voiceflow se comunica enviando un 'message' cuando el chat se cierra
        window.addEventListener('message', (event) => {
            // Se verifica que el evento provenga del chatbot de Voiceflow y sea un evento de cierre.
            // Los tipos de eventos comunes son 'end', 'close' o 'collapse'.
            if (event.data && (event.data.type === 'end' || event.data.type === 'close' || event.data.type === 'collapse')) {
                
                // Si el chatbot de Voiceflow se cierra, mostramos tu botón de nuevo
                toggleButton.style.display = 'block';
            }
        });
    }


    // --------------------------------------
    // 3. Animación de Carga de Tarjetas (Se mantiene)
    // --------------------------------------
    const tipCards = document.querySelectorAll('.tip-card');

    tipCards.forEach((card, index) => {
        // Aplica un retraso basado en el índice para un efecto escalonado
        const delay = index * 0.2; 
        card.style.transitionDelay = `${delay}s`;
        
        // Ejecuta la animación poco después de la carga
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.transition = 'transform 0.5s ease-out, opacity 0.5s ease-out';
        }, 50); 
    });


    // --------------------------------------
    // 4. Ejemplo de Interacción (Scroll)
    // --------------------------------------
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('cuidados').scrollIntoView({ behavior: 'smooth' });
        });
    }
});
    // ----------------------------------------------------
    // Lógica para Reaparecer tu Botón al Cerrar Voiceflow
    // ----------------------------------------------------

    // Voiceflow emite un evento cuando el chat se cierra
    window.addEventListener('message', (event) => {
        // Voiceflow usa postMessage para comunicarse; verificamos el origen y el tipo de evento
        if (event.data.type === 'end' || event.data.type === 'close') {
            
            // Si el chatbot de Voiceflow se cierra, mostramos tu botón de nuevo
            toggleButton.style.display = 'block';
        }
    });