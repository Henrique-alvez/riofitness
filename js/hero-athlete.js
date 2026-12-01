/**
 * RIO FITNESS ACADEMIA - HERO ATHLETE CINEMATIC & BIOMECHANIC CONTROLLER
 * Orchestrates the realistic dumbbell bicep curl repetition cycle,
 * HUD telemetry (Repetitions, Joint Angle, Muscle Tension, Heart Rate),
 * and cinematic opening reveal.
 */

class HeroAthleteController {
  constructor() {
    this.container = document.querySelector('.athlete-composition-wrapper');
    this.repCountBadge = document.getElementById('hero-rep-counter');
    this.progressFill = document.getElementById('hero-tension-progress');
    this.hudAngle = document.getElementById('hero-joint-angle');
    this.hudTensionVal = document.getElementById('hero-tension-val');
    this.bicepGlow = document.querySelector('.bicep-flex-mesh');
    this.videoEl = document.getElementById('hero-athlete-video');
    
    this.reps = 8;
    this.cycleDuration = 3600; // ms per curl rep
    this.isPaused = false;
    this.playbackRate = 1.0;
    
    this.init();
    this.initStyleSwitcher();
  }

  initStyleSwitcher() {
    const buttons = document.querySelectorAll('.style-switch-btn');
    const imgEl = document.getElementById('hero-athlete-img');
    const videoEl = document.getElementById('hero-athlete-video');

    const styles = {
      '1': {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=85'
      },
      '2': {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85'
      },
      '3': {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1400&q=85'
      }
    };

    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const styleId = btn.getAttribute('data-style');
        const selected = styles[styleId];

        if (selected.type === 'video') {
          if (videoEl) {
            videoEl.style.display = 'block';
            const playPromise = videoEl.play();
            if (playPromise !== undefined) {
              playPromise.then(() => {
                if (imgEl) imgEl.style.display = 'none';
              }).catch(() => {
                // Se o navegador ou host bloquear o vídeo (CORS/autoplay), mantém a foto do atleta
                if (videoEl) videoEl.style.display = 'none';
                if (imgEl) {
                  imgEl.style.display = 'block';
                  imgEl.style.opacity = '1';
                }
              });
            }
          }
        } else {
          if (videoEl) {
            videoEl.style.display = 'none';
            videoEl.pause();
          }
          if (imgEl) {
            imgEl.style.opacity = '0';
            imgEl.style.display = 'block';
            imgEl.src = selected.src;
            imgEl.onload = () => {
              imgEl.style.opacity = '1';
            };
            imgEl.onerror = () => {
              // Fallback seguro caso o host externo bloqueie referer
              imgEl.src = 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=85';
              imgEl.style.opacity = '1';
            };
          }
        }
      });
    });
  }

  init() {
    this.startBiomechanicTelemetry();
    this.bindHoverInteractions();
    this.initCinematicIntro();
  }

  /**
   * Biomechanic Telemetry Loop
   * Computes muscle contraction curve, elbow flexion angle, and rep increment.
   */
  startBiomechanicTelemetry() {
    const startTime = performance.now();

    const updateFrame = (now) => {
      if (!this.isPaused) {
        const elapsed = (now - startTime) * this.playbackRate;
        const cycleProgress = (elapsed % this.cycleDuration) / this.cycleDuration;

        // Biomechanical Repetition Phase (Sine curve: 0 -> 1 -> 0)
        // 0.0 to 0.45: Concentric curl (lifting & peak squeeze)
        // 0.45 to 0.55: Peak contraction hold
        // 0.55 to 1.0: Eccentric return (lowering with control)
        let tension = 0;
        let angle = 135;

        if (cycleProgress < 0.45) {
          // Concentric
          const t = cycleProgress / 0.45;
          const ease = t * t * (3 - 2 * t);
          tension = ease * 100;
          angle = 135 - ease * 90; // down to 45°
        } else if (cycleProgress < 0.55) {
          // Peak squeeze
          tension = 100;
          angle = 45;
        } else {
          // Eccentric
          const t = (cycleProgress - 0.55) / 0.45;
          const ease = t * t * (3 - 2 * t);
          tension = (1 - ease) * 100;
          angle = 45 + ease * 90; // back to 135°
        }

        // Rep Count Trigger
        const currentRepIndex = Math.floor(elapsed / this.cycleDuration) + 8;
        if (currentRepIndex !== this.reps) {
          this.reps = currentRepIndex;
          if (this.repCountBadge) {
            this.repCountBadge.textContent = `${this.reps} / 12`;
            this.repCountBadge.classList.add('rep-bump');
            setTimeout(() => this.repCountBadge.classList.remove('rep-bump'), 300);
          }
        }

        // Update HUD
        if (this.progressFill) {
          this.progressFill.style.width = `${tension.toFixed(0)}%`;
        }
        if (this.hudAngle) {
          this.hudAngle.textContent = `${Math.round(angle)}°`;
        }
        if (this.hudTensionVal) {
          this.hudTensionVal.textContent = `${Math.round(tension)}%`;
        }

        // Synchronize muscle pump glow
        if (this.bicepGlow) {
          const glowIntensity = (tension / 100) * 0.85 + 0.15;
          this.bicepGlow.style.opacity = glowIntensity.toFixed(2);
          this.bicepGlow.style.transform = `scale(${(0.9 + (tension / 100) * 0.35).toFixed(2)})`;
        }
      }

      requestAnimationFrame(updateFrame);
    };

    requestAnimationFrame(updateFrame);
  }

  /**
   * Hover & Interactive HUD controls
   */
  bindHoverInteractions() {
    if (!this.container) return;

    this.container.addEventListener('mouseenter', () => {
      this.container.classList.add('hud-active');
    });

    this.container.addEventListener('mouseleave', () => {
      this.container.classList.remove('hud-active');
    });

    // Speed toggle button if present
    const toggleSpeedBtn = document.getElementById('toggle-slowmo-btn');
    if (toggleSpeedBtn) {
      toggleSpeedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.playbackRate = this.playbackRate === 1.0 ? 0.4 : 1.0;
        toggleSpeedBtn.textContent = this.playbackRate === 1.0 ? 'Velocidade: 1x' : 'Velocidade: 0.4x (Slow-Mo)';
        if (this.videoEl) {
          this.videoEl.playbackRate = this.playbackRate;
        }
      });
    }
  }

  /**
   * Cinematic Entrance Animation
   */
  initCinematicIntro() {
    const loader = document.querySelector('.cinematic-loader');
    
    // Simulate preloading of core visual assets
    window.addEventListener('load', () => {
      setTimeout(() => {
        if (loader) {
          loader.classList.add('fade-out');
        }
        this.triggerHeroSequencing();
      }, 900);
    });

    // Safety fallback in case window load takes too long
    setTimeout(() => {
      if (loader && !loader.classList.contains('fade-out')) {
        loader.classList.add('fade-out');
        this.triggerHeroSequencing();
      }
    }, 2800);
  }

  triggerHeroSequencing() {
    const words = document.querySelectorAll('.hero-headline .reveal-word');
    words.forEach((word, index) => {
      setTimeout(() => {
        word.classList.add('revealed');
      }, index * 120 + 200);
    });

    const athleteWrapper = document.querySelector('.athlete-composition-wrapper');
    if (athleteWrapper) {
      setTimeout(() => {
        athleteWrapper.style.opacity = '1';
        athleteWrapper.style.transform = 'translateY(0) scale(1)';
      }, 500);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new HeroAthleteController();
});
