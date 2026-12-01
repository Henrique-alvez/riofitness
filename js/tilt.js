/**
 * RIO FITNESS ACADEMIA - 3D TILT & LIGHTING CONTROLLER
 * Lightweight, zero-dependency 3D perspective tilt with specular orange glare
 */

class TiltController {
  constructor(selector, options = {}) {
    this.elements = document.querySelectorAll(selector);
    this.options = Object.assign({
      maxTilt: 12,        // max tilt rotation (deg)
      perspective: 1000,  // transform perspective
      scale: 1.02,        // scale on hover
      speed: 400,         // transition speed (ms)
      glare: true,        // add dynamic lighting sheen
      maxGlare: 0.35      // max glare opacity
    }, options);

    if (window.matchMedia('(pointer: coarse)').matches) {
      // Don't initialize heavy tilt on touch screens
      return;
    }

    this.init();
  }

  init() {
    this.elements.forEach(el => {
      this.attachEvents(el);
    });
  }

  attachEvents(el) {
    el.style.transformStyle = 'preserve-3d';
    el.style.transition = `transform ${this.options.speed}ms cubic-bezier(0.16, 1, 0.3, 1)`;

    let glareElement = null;
    if (this.options.glare) {
      glareElement = document.createElement('div');
      glareElement.className = 'tilt-glare-effect';
      glareElement.style.cssText = `
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        pointer-events: none;
        border-radius: inherit;
        background: radial-gradient(circle at 50% 50%, rgba(255, 106, 0, ${this.options.maxGlare}) 0%, transparent 60%);
        opacity: 0;
        mix-blend-mode: screen;
        transition: opacity ${this.options.speed}ms ease;
      `;
      el.appendChild(glareElement);
    }

    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const percentX = (x - centerX) / centerX;
      const percentY = (y - centerY) / centerY;

      const rotateX = (-percentY * this.options.maxTilt).toFixed(2);
      const rotateY = (percentX * this.options.maxTilt).toFixed(2);

      el.style.transform = `perspective(${this.options.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${this.options.scale}, ${this.options.scale}, ${this.options.scale})`;

      if (glareElement) {
        glareElement.style.opacity = '1';
        glareElement.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(255, 106, 0, ${this.options.maxGlare}) 0%, transparent 60%)`;
      }
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = `perspective(${this.options.perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      if (glareElement) {
        glareElement.style.opacity = '0';
      }
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new TiltController('.benefit-card', { maxTilt: 8, scale: 1.03 });
  new TiltController('.workout-card', { maxTilt: 10, scale: 1.03 });
  new TiltController('.plan-card', { maxTilt: 6, scale: 1.02 });
  new TiltController('.testimonial-card', { maxTilt: 6, scale: 1.02 });
});
