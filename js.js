// js.js - Versión Premium

// Inicializar AOS
AOS.init({
  duration: 800,
  once: true,
  easing: 'ease-out-cubic'
});

// Slider automático
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
  currentSlide = index;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % dots.length;
  showSlide(currentSlide);
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    const slideIndex = parseInt(dot.getAttribute('data-slide'));
    showSlide(slideIndex);
  });
});

setInterval(nextSlide, 8000);

// Parallax suave (opcional, ligero)
window.addEventListener('scroll', () => {
  const parallax = document.querySelector('.parallax-bg');
  if (parallax) {
    const offset = window.pageYOffset;
    parallax.style.transform = `translateY(${offset * 0.3}px)`;
  }
});

// Modal de Contacto
const contactModal = document.getElementById('contactModal');
const openContactBtns = document.querySelectorAll('.btn-contact, #openContactModal');
const closeContactModal = document.getElementById('closeContactModal');

openContactBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    contactModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
});

closeContactModal.addEventListener('click', () => {
  contactModal.style.display = 'none';
  document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
  if (e.target === contactModal) {
    contactModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

// Inicializar EmailJS (reemplaza con tus credenciales)
(function() {
  emailjs.init("TU_PUBLIC_KEY_DE_EMAILJS"); // 👈 ¡REEMPLAZA ESTO!
})();

// Envío real con EmailJS
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  emailjs.sendForm('service_tu_servicio', 'template_tu_template', this)
    .then(() => {
      alert('¡Gracias! Hemos recibido tu solicitud. Un asesor se contactará contigo en menos de 24 horas.');
      this.reset();
      contactModal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }, (error) => {
      console.error('Error:', error);
      alert('Hubo un error al enviar. Por favor, inténtalo más tarde.');
    });
});

// Chatbot (mejorado)
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const openChat = document.getElementById('openChat');
const closeChat = document.getElementById('closeChat');

function addMessage(text, sender = 'bot') {
  const msg = document.createElement('p');
  msg.textContent = text;
  msg.style.textAlign = sender === 'user' ? 'right' : 'left';
  msg.style.color = sender === 'user' ? '#c9b07a' : '#ccc';
  msg.style.fontWeight = sender === 'user' ? '600' : 'normal';
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener('click', () => {
  const text = userInput.value.trim();
  if (text) {
    addMessage(text, 'user');
    userInput.value = '';
    setTimeout(() => {
      addMessage("Gracias por contactarnos. ¿Te gustaría agendar una prueba de manejo o recibir el catálogo digital?");
    }, 800);
  }
});

userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendBtn.click();
});

openChat.addEventListener('click', () => {
  chatbot.style.display = 'flex';
});

closeChat.addEventListener('click', () => {
  chatbot.style.display = 'none';
});

// Acordeones
document.querySelectorAll('.acordeon-header').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.acordeon-item');
    const content = item.querySelector('.acordeon-content');
    content.classList.toggle('show');
  });
});

// ... código anterior ...

// Modo Oscuro/Claro
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Verificar preferencia guardada
const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
  body.classList.add('light-mode');
  themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const isLight = body.classList.contains('light-mode');
  
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  
  themeToggle.innerHTML = isLight 
    ? '<i class="fas fa-sun"></i>' 
    : '<i class="fas fa-moon"></i>';
});

// Lightbox: mejora la UI (opcional)
lightbox.option({
  'resizeDuration': 200,
  'wrapAround': true,
  'albumLabel': "Imagen %1 de %2",
  'alwaysShowNavOnTouchDevices': true
});

