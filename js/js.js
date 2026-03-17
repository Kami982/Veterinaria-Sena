document.addEventListener('DOMContentLoaded', function() {
    const citaForm = document.getElementById('appointmentForm');
    const mensajeDiv = document.getElementById('mensajeCita');
    const navLinks = document.querySelectorAll('.nav-link');
    const readMoreLinks = document.querySelectorAll('.read-more');
    
    function mostrarMensaje(texto, tipo) {
        if (mensajeDiv) {
            mensajeDiv.textContent = texto;
            mensajeDiv.className = 'mensaje-cita ' + tipo;
            
            setTimeout(() => {
                mensajeDiv.style.display = 'none';
            }, 5000);
        }
    }
    
    if (citaForm) {
        citaForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const mascota = document.getElementById('mascota').value.trim();
            const edad = document.getElementById('edad').value;
            const fecha = document.getElementById('fecha').value;
            const hora = document.getElementById('hora').value;
            const amo = document.getElementById('amo').value.trim();
            
            if (!mascota || !edad || !fecha || !hora || !amo) {
                mostrarMensaje('❌ Complete todos los campos obligatorios', 'error');
                return;
            }
            
            if (edad < 0 || edad > 30) {
                mostrarMensaje('❌ La edad debe estar entre 0 y 30 años', 'error');
                return;
            }
            
            const fechaHoraSeleccionada = new Date(`${fecha}T${hora}`);
            const ahora = new Date();
            
            if (fechaHoraSeleccionada < ahora) {
                mostrarMensaje('❌ La fecha no puede ser en el pasado', 'error');
                return;
            }
            
            mostrarMensaje(`✅ Cita confirmada para ${mascota} (dueño: ${amo})`, 'success');
            
            this.style.animation = 'pulse 0.5s';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const opcion = this.textContent.replace(/\./g, '');
            const href = this.getAttribute('href');
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            let mensaje = '';
            switch(opcion) {
                case 'Servicios':
                    mensaje = '🩺 Ofrecemos: Consultas, Vacunación, Cirugías, Laboratorio, Emergencias 24/7';
                    document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
                    break;
                case 'Productos':
                    mensaje = '🛒 Productos: Alimentos, Accesorios, Medicamentos, Juguetes, Higiene';
                    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' });
                    break;
                case 'Guardería':
                    mensaje = '🏠 Guardería: Cuidado diario, paseos, alimentación, diversión asegurada';
                    document.getElementById('guarderia')?.scrollIntoView({ behavior: 'smooth' });
                    break;
                case 'Promociones':
                    mensaje = '🎉 Promociones: 20% en primera consulta, Paquetes de vacunación con descuento';
                    document.getElementById('promociones')?.scrollIntoView({ behavior: 'smooth' });
                    break;
                case 'Consejos':
                    mensaje = '📚 Consejos: Alimentación, ejercicio, cuidados, educación y más';
                    document.getElementById('consejos')?.scrollIntoView({ behavior: 'smooth' });
                    break;
            }
            
            mostrarToast(mensaje, opcion);
        });
    });
    
    function mostrarToast(mensaje, titulo) {
        const toast = document.createElement('div');
        toast.className = 'toast-mensaje';
        toast.innerHTML = `
            <strong>${titulo}</strong><br>
            ${mensaje}
        `;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #2b5e3b;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideInRight 0.3s ease;
            border-left: 5px solid #f5b342;
            max-width: 300px;
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }
    
    readMoreLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const article = this.closest('.article-card');
            const title = article.querySelector('h3').textContent;
            const topic = this.getAttribute('data-topic');
            
            let informacion = '';
            if (topic === 'cuidados-perro') {
                informacion = '🐕 Cuidados básicos: Alimentación balanceada, ejercicio diario, vacunas al día, cepillado regular, visitas al veterinario cada 6 meses.';
            } else if (topic === 'viaje-mascota') {
                informacion = '✈️ Viajar con mascota: Documentación al día, transportadora cómoda, agua fresca, paradas cada 2 horas, nunca dejarlo solo en el auto.';
            } else if (topic === 'servicios') {
                informacion = '🩺 Nuestros servicios incluyen: Medicina preventiva, diagnóstico por imágenes, laboratorio, cirugía, hospitalización y emergencias.';
            }
            
            mostrarToast(informacion, title);
        });
    });
    
    const edadInput = document.getElementById('edad');
    if (edadInput) {
        edadInput.addEventListener('input', function() {
            let valor = parseInt(this.value);
            if (isNaN(valor) || valor < 0) {
                this.value = 0;
            } else if (valor > 30) {
                this.value = 30;
            }
        });
    }
    
    const fechaInput = document.getElementById('fecha');
    if (fechaInput) {
        const hoy = new Date().toISOString().split('T')[0];
        fechaInput.setAttribute('min', hoy);
        
        fechaInput.addEventListener('change', function() {
            const fechaSel = this.value;
            if (fechaSel < hoy) {
                this.value = hoy;
            }
        });
    }
    
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});

function mostrarInfo(seccion) {
    let titulo = '';
    let mensaje = '';
    
    switch(seccion) {
        case 'productos':
            titulo = 'Nuestros Productos';
            mensaje = '🛒 Encuentra: Alimentos premium, snacks, juguetes interactivos, camas, correas, shampoos, medicamentos y accesorios. ¡Todo con 15% de descuento para socios!';
            break;
        case 'guarderia':
            titulo = 'Guardería';
            mensaje = '🏠 Servicio de lunes a viernes 7am-8pm, sábados 8am-4pm. Incluye: 3 comidas diarias, paseos, juegos supervisados, cámara en vivo para que veas a tu mascota.';
            break;
        case 'promociones':
            titulo = 'Promociones';
            mensaje = '🎊 Promo Julio: 30% en baño y corte, 2x1 en vacunas, 20% en planes de bienestar anual. ¡Pregunta por nuestras ofertas especiales!';
            break;
    }
    
    const toast = document.createElement('div');
    toast.innerHTML = `<strong>${titulo}</strong><br>${mensaje}`;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #2b5e3b;
        color: white;
        padding: 20px 30px;
        border-radius: 50px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideUp 0.3s ease;
        border-bottom: 5px solid #f5b342;
        text-align: center;
        min-width: 300px;
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 4000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes slideUp {
        from {
            transform: translate(-50%, 100%);
            opacity: 0;
        }
        to {
            transform: translate(-50%, 0);
            opacity: 1;
        }
    }
    
    @keyframes slideDown {
        from {
            transform: translate(-50%, 0);
            opacity: 1;
        }
        to {
            transform: translate(-50%, 100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);