document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const progressBar = loadingScreen.querySelector('.progress-bar');
    const bookScreen = document.getElementById('book-screen');
    const gameOverScreen = document.getElementById('game-over-screen');

    const pageContentLeft = document.getElementById('page-content-left');
    const pageContentRight = document.getElementById('page-content-right');
    const currentPageLeftSpan = document.getElementById('current-page-left');
    const currentPageRightSpan = document.getElementById('current-page-right');
    const totalPagesSpan = document.getElementById('total-pages');
    const prevPageBtn = document.getElementById('prev-page-btn');
    const nextPageBtn = document.getElementById('next-page-btn');
    const closeCycleBtn = document.getElementById('close-cycle-btn');
    const respawnBtn = document.getElementById('respawn-btn');
    const finalScoreSpan = document.getElementById('final-score');

    let currentPage = 0; // Empieza en la página 0 (o 1 si solo contamos las visibles)
    let pageData = []; // Aquí guardaremos todo el contenido del libro

    // --- Contenido del Libro (¡AQUÍ PERSONALIZAS CON TU HISTORIA!) ---
    // Cada elemento del array representa un par de páginas (izquierda y derecha)
    // Puedes incluir HTML, <p>, <img>, etc.
    pageData = [
        {
            left: `
                <p><strong>NUESTRO MUNDO: Un Viaje a Blanco</strong></p>
                <p>Diciembre 2022 - Diciembre 2024</p>
                <p>Aquí es donde construimos nuestro primer refugio, con promesas de un futuro juntos.</p>
                <p>Nuestros primeros bloques fueron de ilusión y esperanza.</p>
            `,
            right: `
                <p><strong>Día 1: Semilla de un sueño.</strong></p>
                <p>Conocí a un hombre que prometió un jardín, pero solo me dejó un desierto.</p>
                <img src="your_photo_couple_1.jpg" alt="Recuerdo de la montaña" class="page-image">
                <p>Este mundo, lleno de mi esfuerzo, buscaba ser el tuyo. Te ayudé a ver la universidad, el crecimiento.</p>
            `
        },
        {
            left: `
                <p><strong>Construyendo Juntos...</strong></p>
                <p>La cena con mis padres, el frío de la cima que escalamos, cada palabra de aliento que te di.</p>
                <img src="your_photo_couple_2.jpg" alt="Cena con padres" class="page-image">
                <p>Te enseñé que eras digno de un amor incondicional.</p>
            `,
            right: `
                <p><strong>Inventario de un corazón.</strong></p>
                <p>Te di un cuadro de nuestras manos, una camiseta de Girlfriend, ramos de Hot Wheels.</p>
                <img src="your_photo_couple_3.jpg" alt="Ramo Hot Wheels" class="page-image">
                <p>Cada detalle, cada código, cada página web fue un fragmento de mi alma.</p>
            `
        },
        {
            left: `
                <p><strong>La Promesa de un Mañana.</strong></p>
                <p>Yo quería que fueras tú. Quería casarme, tener una familia, jugar todas las noches contigo.</p>
                <p>Mi fe en ti era inquebrantable, esperando que mi amor te ayudara a crecer.</p>
            `,
            right: `
                <p><strong>Error 404: Conexión Perdida.</strong></p>
                <p>Servidor no compatible. Tus bromas, tu falta de valores, tu inmadurez y tu silencio me mostraron el camino.</p>
                <p>Mi amor fue demasiado grande para este mundo que no quería ser construido.</p>
                <p>Ya no estoy aquí. Feliz vida.</p>
            `
        }
        // Agrega más objetos para más pares de páginas
    ];

    const totalPairsOfPages = pageData.length; // Total de pares de páginas (izquierda y derecha)

    // --- Función para cargar el contenido de las páginas ---
    function loadPage(pageIndex) {
        if (pageIndex >= 0 && pageIndex < totalPairsOfPages) {
            pageContentLeft.innerHTML = pageData[pageIndex].left;
            pageContentRight.innerHTML = pageData[pageIndex].right;
            currentPageLeftSpan.textContent = (pageIndex * 2) + 1; // Página izquierda
            currentPageRightSpan.textContent = (pageIndex * 2) + 2; // Página derecha
            totalPagesSpan.textContent = totalPairsOfPages * 2; // Mostrar total de páginas
        }

        // Mostrar/ocultar flechas
        prevPageBtn.style.visibility = (pageIndex === 0) ? 'hidden' : 'visible';
        nextPageBtn.style.visibility = (pageIndex === totalPairsOfPages - 1) ? 'hidden' : 'visible';
        
        // Mostrar botón CLOSE CYCLE solo en la última página
        closeCycleBtn.style.display = (pageIndex === totalPairsOfPages - 1) ? 'block' : 'none';
    }

    // --- Manejadores de eventos de las flechas ---
    prevPageBtn.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            loadPage(currentPage);
        }
    });

    nextPageBtn.addEventListener('click', () => {
        if (currentPage < totalPairsOfPages - 1) {
            currentPage++;
            loadPage(currentPage);
        }
    });


    // --- Lógica de la Pantalla de Carga ---
    let progress = 0;
    const loadingInterval = setInterval(() => {
        progress += 5; // Aumenta el progreso
        progressBar.style.width = `${progress}%`;

        if (progress >= 100) {
            clearInterval(loadingInterval);
            setTimeout(() => {
                loadingScreen.classList.remove('active');
                bookScreen.classList.add('active'); // Muestra la pantalla del libro
                loadPage(currentPage); // Carga la primera página del libro
            }, 500); // Pequeño retraso para la transición
        }
    }, 150); // Velocidad de la barra de carga

    // --- Lógica del botón CLOSE CYCLE ---
    closeCycleBtn.addEventListener('click', () => {
        bookScreen.classList.remove('active');
        gameOverScreen.classList.add('active');
        
        // Calcular los días juntos (desde Dic 2022 hasta 31 Dic 2024)
        const startDate = new Date('2022-12-01'); // Ajusta tu fecha de inicio real
        const endDate = new Date('2024-12-31'); // Ajusta tu fecha de fin real (31 de diciembre)
        const diffTime = Math.abs(endDate - startDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        finalScoreSpan.textContent = diffDays;
    });

    // --- Lógica del botón RESPAWN (con efecto de desintegración) ---
    respawnBtn.addEventListener('click', () => {
        // Implementa el efecto de desintegración aquí
        // Esto es un placeholder; la desintegración real requiere librerías o Canvas
        gameOverScreen.style.transition = 'opacity 2s ease-out';
        gameOverScreen.style.opacity = '0';
        
        // Simulamos la desintegración con un retraso y luego redirigimos/bloqueamos
        setTimeout(() => {
            document.body.innerHTML = '<div style="background-color:black; width:100vw; height:100vh; display:flex; justify-content:center; align-items:center; color:white; font-family:\'Minecraftia\', sans-serif; font-size:2em; text-align:center;">Ya no estoy aquí. Feliz vida.</div>';
            // Aquí podrías guardar una cookie para bloquear futuras visitas
            // localStorage.setItem('last_login_closed', 'true'); 
        }, 1500);
    });

    // --- Inicialización: Bloquear acceso si ya se cerró (ejemplo con localStorage) ---
    // if (localStorage.getItem('last_login_closed') === 'true') {
    //     document.body.innerHTML = '<div style="background-color:black; width:100vw; height:100vh; display:flex; justify-content:center; align-items:center; color:white; font-family:\'Minecraftia\', sans-serif; font-size:2em; text-align:center;">Ya no estoy aquí. Feliz vida.</div>';
    // } else {
    //     loadingScreen.classList.add('active');
    // }
    
    // Por ahora, solo iniciamos la pantalla de carga al inicio
    loadingScreen.classList.add('active');
});