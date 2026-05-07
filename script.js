// 1. FUNCIONALIDAD: MODO OSCURO
const btnTheme = document.getElementById('theme-toggle');
const body = document.body;

btnTheme.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Cambiamos el texto del botón para que el usuario sepa qué modo activará
    if (body.classList.contains('dark-mode')) {
        btnTheme.innerText = "Modo Claro";
    } else {
        btnTheme.innerText = "Modo Oscuro";
    }
});

// 2. FUNCIONALIDAD: SALUDO PERSONALIZADO
const inputName = document.getElementById('user-name');
const btnGreet = document.getElementById('btn-greet');
const welcomeMsg = document.getElementById('welcome-msg');

btnGreet.addEventListener('click', () => {
    const nombre = inputName.value.trim();
    
    if (nombre !== "") {
        welcomeMsg.innerText = `¡Hola, ${nombre}! ¿Cuál será tu próximo destino?`;
        inputName.value = ""; // Limpiamos el cuadro después de saludar
    } else {
        alert("Por favor, ingresá tu nombre para personalizar tu experiencia.");
    }
});

// 3. FUNCIONALIDAD: INFORMACIÓN DETALLADA DE DESTINOS (SWITCH)
const botonesInfo = document.querySelectorAll('.btn-info');

botonesInfo.forEach((boton) => {
    boton.addEventListener('click', (evento) => {
        // Obtenemos el nombre del destino que está en el h3 de esa tarjeta
        const tituloDestino = evento.target.parentElement.querySelector('h3').innerText;
        
        let detalle = "";

        // Lógica para mostrar info según el texto del título
        switch (tituloDestino) {
            case "Tafí del Valle":
                detalle = "Tafí está a 2000 metros de altura. ¡No te pierdas los quesos artesanales y el Museo de la Banda!";
                break;
            case "Cataratas del Iguazú":
                detalle = "Ubicadas en Misiones, tienen 275 saltos. ¡La Garganta del Diablo es una experiencia única!";
                break;
            case "San Carlos de Bariloche":
                detalle = "Famosa por el Cerro Catedral y el chocolate artesanal. ¡Ideal para esquiar o hacer trekking!";
                break;
            case "Mendoza":
                detalle = "Tierra del buen vino y el sol. Podés visitar bodegas increíbles al pie de la Cordillera.";
                break;
            case "Salta \"La Linda\"":
                detalle = "Disfrutá de las peñas folclóricas, el Tren a las Nubes y sus famosas empanadas.";
                break;
            default:
                detalle = "¡Este destino es increíble! Pronto tendremos más paquetes disponibles.";
        }

        alert(detalle);
    });
});

// 4. FUNCIONALIDAD: BOTÓN DE CONTACTO
const btnEnviar = document.getElementById('btn-enviar');
if (btnEnviar) {
    btnEnviar.addEventListener('click', () => {
        alert("¡Mensaje enviado con éxito! Un asesor se contactará con vos pronto.");
    });
}