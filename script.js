document.addEventListener('DOMContentLoaded', () => {
    console.log('SCRIPT CARGADO v2 - DOM LISTO');

    // Forzar scroll arriba al recargar
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Referencias al DOM
    const modal = document.getElementById('galleryModal');
    const openBtn = document.getElementById('openGalleryBtn');
    const closeBtn = document.querySelector('.close-btn');
    const imgElement = document.querySelector('.carousel-image');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    // Referencias Modal Donación
    const donateLink = document.getElementById('donateLink');
    const donateModal = document.getElementById('donateModal');
    const closeDonate = document.querySelector('.close-donate');

    // Lista de imágenes (orden según file system)
    const images = [
        'assets/imagen1.jpg',
        'assets/imagen2.jpeg',
        'assets/imagen3.jpg',
        'assets/imagen4.jpg'
    ];

    let currentIndex = 0;

    // Función para actualizar la imagen
    const showImage = (index) => {
        imgElement.style.opacity = '0';
        setTimeout(() => {
            imgElement.src = images[index];
            imgElement.onload = () => {
                imgElement.style.opacity = '1';
            };
        }, 200);
    };

    // Función next
    const nextImage = () => {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    };

    // Función prev
    const prevImage = () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    };

    // Event Listeners
    openBtn.addEventListener('click', () => {
        modal.classList.add('show');
        showImage(currentIndex); // Mostrar imagen actual al abrir
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    // Cerrar modal al hacer clic fuera de la imagen
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show'); // Keep using classList.remove('show') for consistency with openBtn
        }
    });

    // Event Listeners Donación
    // Event Listeners Donación
    if (donateLink) {
        donateLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (donateModal) {
                donateModal.style.display = 'flex';
                // Small timeout to allow display:flex to apply before opacity transition
                setTimeout(() => {
                    donateModal.style.opacity = '1';
                }, 10);
            }
        });
    }

    if (closeDonate) {
        closeDonate.addEventListener('click', () => {
            if (donateModal) donateModal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (donateModal && e.target === donateModal) {
            donateModal.style.display = 'none';
        }
    });





    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Evitar cerrar modal
        nextImage();
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });

    // Teclado
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('show')) return;

        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'Escape') modal.classList.remove('show');
    });

    // Transición suave para imagen
    imgElement.style.transition = 'opacity 0.2s ease-in-out';

    // Configuración de Particles.js
    /* particlesJS.load(@dom-id, @path-json, @callback (optional)); */
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 80,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#ffffff"
            },
            "shape": {
                "type": "circle",
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                }
            },
            "opacity": {
                "value": 0.8,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 3, /* Puntos pequeños */
                "random": true,
                "anim": {
                    "enable": false
                }
            },
            "line_linked": {
                "enable": false /* Solo puntitos, sin líneas */
            },
            "move": {
                "enable": true,
                "speed": 0.5, /* Velocidad LENTA como se pidió */
                "direction": "none", /* Movimiento aleatorio */
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "bubble" /* Efecto sutil al pasar el mouse por el fondo */
                },
                "onclick": {
                    "enable": true,
                    "mode": "push"
                },
                "resize": true
            },
            "modes": {
                "bubble": {
                    "distance": 200,
                    "size": 4,
                    "duration": 2,
                    "opacity": 1,
                    "speed": 3
                },
                "push": {
                    "particles_nb": 4
                }
            }
        },
        "retina_detect": true
    });
});
