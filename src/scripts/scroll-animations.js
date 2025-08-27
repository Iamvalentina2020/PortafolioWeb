// Scroll Animation Manager - Estilo Apple
class ScrollAnimationManager {
  constructor() {
    this.observers = new Map();
    this.animatedElements = new Set();
    this.init();
  }

  init() {
    // Configurar Intersection Observer
    this.setupIntersectionObserver();
    
    // Configurar parallax sutil
    this.setupParallax();
    
    // Configurar animaciones de texto
    this.setupTextAnimations();
    
    // Inicializar cuando el DOM esté listo
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.startAnimations());
    } else {
      this.startAnimations();
    }
  }

  setupIntersectionObserver() {
    const options = {
      root: null,
      rootMargin: '-10% 0px -10% 0px',
      threshold: [0, 0.1, 0.5]
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
          this.animateElement(entry.target);
          this.animatedElements.add(entry.target);
        }
      });
    }, options);
  }

  setupParallax() {
    let ticking = false;
    
    const updateParallax = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax-slow');
      
      parallaxElements.forEach(el => {
        const rate = scrolled * -0.5;
        el.style.transform = `translateY(${rate}px)`;
      });
      
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    });
  }

  setupTextAnimations() {
    // Preparar elementos de texto para animación
    document.querySelectorAll('.text-build').forEach(element => {
      const text = element.textContent;
      const words = text.split(' ');
      
      element.innerHTML = words.map(word => 
        `<span>${word}</span>`
      ).join(' ');
    });
  }

  animateElement(element) {
    // Añadir clase de animación principal
    element.classList.add('animate-in');

    // Animaciones específicas por tipo
    if (element.classList.contains('text-build')) {
      this.animateTextBuild(element);
    }

    if (element.classList.contains('stagger-container')) {
      this.animateStaggeredChildren(element);
    }

    // Triggear animación AnimeJS si existe
    if (window.anime && element.dataset.anime) {
      this.triggerAnimeAnimation(element);
    }
  }

  animateTextBuild(element) {
    const spans = element.querySelectorAll('span');
    spans.forEach((span, index) => {
      setTimeout(() => {
        span.style.transitionDelay = `${index * 0.1}s`;
        span.classList.add('animate-in');
      }, index * 50);
    });
  }

  animateStaggeredChildren(container) {
    const children = container.children;
    Array.from(children).forEach((child, index) => {
      setTimeout(() => {
        child.classList.add('animate-in');
      }, index * 150);
    });
  }

  triggerAnimeAnimation(element) {
    const animationType = element.dataset.anime;
    
    if (animationType === 'scale-rotate') {
      window.anime({
        targets: element,
        scale: [0.8, 1],
        rotate: [5, 0],
        duration: 1200,
        easing: 'easeOutElastic(1, .8)'
      });
    }
    
    if (animationType === 'slide-scale') {
      window.anime({
        targets: element,
        translateX: [100, 0],
        scale: [0.9, 1],
        duration: 800,
        easing: 'easeOutExpo'
      });
    }
  }

  startAnimations() {
    // Observar todos los elementos animables
    const animatableElements = document.querySelectorAll(`
      .scroll-animate,
      .scroll-fade-up,
      .scroll-fade-left,
      .scroll-fade-right,
      .scroll-scale,
      .card-reveal,
      .text-build
    `);

    animatableElements.forEach(el => {
      this.observer.observe(el);
    });

    // Añadir efectos hover
    this.addHoverEffects();
  }

  addHoverEffects() {
    // Efecto hover con AnimeJS
    document.querySelectorAll('.hover-lift').forEach(element => {
      element.addEventListener('mouseenter', () => {
        if (window.anime) {
          window.anime({
            targets: element,
            translateY: -8,
            scale: 1.02,
            duration: 300,
            easing: 'easeOutQuad'
          });
        }
      });

      element.addEventListener('mouseleave', () => {
        if (window.anime) {
          window.anime({
            targets: element,
            translateY: 0,
            scale: 1,
            duration: 300,
            easing: 'easeOutQuad'
          });
        }
      });
    });
  }

  // Método público para añadir nuevos elementos
  observeElement(element) {
    this.observer.observe(element);
  }

  // Método para forzar animación
  forceAnimate(selector) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => this.animateElement(el));
  }
}

// Inicializar el manager de animaciones
window.scrollAnimationManager = new ScrollAnimationManager();

// Exportar para uso en otros scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ScrollAnimationManager;
}
