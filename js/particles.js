/**
 * RIO FITNESS ACADEMIA - CANVAS PARTICLES SYSTEM
 * High-performance 60fps ember particles and atmospheric mist
 */

class EmberParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.numParticles = window.innerWidth < 768 ? 24 : 55;
    this.mouse = { x: -1000, y: -1000, radius: 100 };
    this.animationFrameId = null;

    this.init();
    this.bindEvents();
    this.animate();
  }

  init() {
    this.resize();
    this.particles = [];
    for (let i = 0; i < this.numParticles; i++) {
      this.particles.push(this.createParticle());
    }
  }

  resize() {
    this.width = this.canvas.width = this.canvas.parentElement.clientWidth || window.innerWidth;
    this.height = this.canvas.height = this.canvas.parentElement.clientHeight || window.innerHeight;
  }

  createParticle() {
    return {
      x: Math.random() * this.width,
      y: this.height + Math.random() * 80,
      size: Math.random() * 3 + 1,
      speedY: Math.random() * 1.5 + 0.6,
      speedX: (Math.random() - 0.5) * 0.8,
      opacity: Math.random() * 0.7 + 0.3,
      fadeSpeed: Math.random() * 0.006 + 0.003,
      color: Math.random() > 0.4 ? '#FF6A00' : '#FF9933',
      blur: Math.random() * 4 + 2
    };
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
    });

    window.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      // Move particle
      p.y -= p.speedY;
      p.x += p.speedX;
      p.opacity -= p.fadeSpeed;

      // Mouse subtle interaction
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < this.mouse.radius) {
        const force = (1 - dist / this.mouse.radius) * 2;
        p.x -= (dx / dist) * force;
        p.y -= (dy / dist) * force;
      }

      // Draw glowing ember
      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, p.opacity);
      this.ctx.shadowBlur = p.blur;
      this.ctx.shadowColor = p.color;
      this.ctx.fillStyle = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();

      // Reset when faded or out of screen
      if (p.opacity <= 0 || p.y < -20 || p.x < -20 || p.x > this.width + 20) {
        this.particles[i] = this.createParticle();
      }
    }

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new EmberParticleSystem('hero-particles-canvas');
});
