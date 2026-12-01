/**
 * RIO FITNESS ACADEMIA - MODAL & OPERATING STATUS CONTROLLER
 * Gerencia o modal de matrícula, seleção interativa de planos,
 * disparo direto para o WhatsApp oficial e status em tempo real de funcionamento.
 */

// Número de WhatsApp da Rio Fitness (DDI + DDD + Número)
// Altere este valor quando desejar apontar para um novo número
const RIO_WHATSAPP_NUMBER = '5535999999999';

class ModalAndStatusController {
  constructor() {
    this.overlay = document.getElementById('enrollment-modal-overlay');
    this.closeBtn = document.getElementById('modal-close-btn');
    this.openModalButtons = document.querySelectorAll('.trigger-enrollment-modal');
    this.statusBadge = document.getElementById('gym-live-status');

    this.modalForm = document.getElementById('standalone-modal-form');
    this.modalPlanSelect = document.getElementById('direct-modal-plan');

    this.contactForm = document.getElementById('enrollment-form');
    this.contactPlanSelect = document.getElementById('modal-plan-select');

    this.init();
  }

  init() {
    this.bindModalEvents();
    this.updateGymStatus();
    this.bindFormSubmissions();
    // Reavalia o status a cada 60 segundos
    setInterval(() => this.updateGymStatus(), 60000);
  }

  bindModalEvents() {
    this.openModalButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const preselectedPlan = btn.getAttribute('data-plan') || '';
        this.selectPlanInDropdowns(preselectedPlan);
        this.openModal();
      });
    });

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.closeModal());
    }

    if (this.overlay) {
      this.overlay.addEventListener('click', (e) => {
        if (e.target === this.overlay) {
          this.closeModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.overlay && this.overlay.classList.contains('active')) {
        this.closeModal();
      }
    });
  }

  selectPlanInDropdowns(planKeyword) {
    if (!planKeyword) return;
    const lower = planKeyword.toLowerCase();

    const updateSelect = (selectEl) => {
      if (!selectEl) return;
      for (let i = 0; i < selectEl.options.length; i++) {
        const opt = selectEl.options[i];
        if (opt.value.toLowerCase().includes(lower) || opt.text.toLowerCase().includes(lower)) {
          selectEl.selectedIndex = i;
          break;
        }
      }
    };

    updateSelect(this.modalPlanSelect);
    updateSelect(this.contactPlanSelect);
  }

  openModal() {
    if (this.overlay) {
      this.overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      // Foca no primeiro input para agilizar digitação
      const firstInput = this.overlay.querySelector('input');
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 150);
      }
    }
  }

  closeModal() {
    if (this.overlay) {
      this.overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  /**
   * Horários Oficiais Rio Fitness Academia (Cambuí/MG - UTC-3):
   * Seg a Qui: 06h às 21h
   * Sex: 06h às 20h
   * Sáb: 08h às 11h
   * Dom: Fechado
   */
  updateGymStatus() {
    if (!this.statusBadge) return;

    const now = new Date();
    const day = now.getDay(); // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTimeVal = hours + minutes / 60;

    let isOpen = false;
    let nextMessage = '';

    if (day >= 1 && day <= 4) {
      // Segunda a Quinta: 06h às 21h
      if (currentTimeVal >= 6.0 && currentTimeVal < 21.0) {
        isOpen = true;
        nextMessage = 'Aberta agora • Fecha às 21h';
      } else if (currentTimeVal < 6.0) {
        nextMessage = 'Fechada agora • Abre às 06h';
      } else {
        nextMessage = 'Fechada agora • Abre amanhã às 06h';
      }
    } else if (day === 5) {
      // Sexta: 06h às 20h
      if (currentTimeVal >= 6.0 && currentTimeVal < 20.0) {
        isOpen = true;
        nextMessage = 'Aberta agora • Fecha às 20h';
      } else if (currentTimeVal < 6.0) {
        nextMessage = 'Fechada agora • Abre às 06h';
      } else {
        nextMessage = 'Fechada agora • Abre amanhã às 08h';
      }
    } else if (day === 6) {
      // Sábado: 08h às 11h
      if (currentTimeVal >= 8.0 && currentTimeVal < 11.0) {
        isOpen = true;
        nextMessage = 'Aberta agora • Fecha às 11h';
      } else if (currentTimeVal < 8.0) {
        nextMessage = 'Fechada agora • Abre às 08h';
      } else {
        nextMessage = 'Fechada agora • Abre segunda às 06h';
      }
    } else {
      // Domingo: Fechado
      nextMessage = 'Fechada aos domingos • Abre segunda às 06h';
    }

    if (isOpen) {
      this.statusBadge.className = 'status-badge open';
      this.statusBadge.innerHTML = `<span class="status-dot"></span> ${nextMessage}`;
    } else {
      this.statusBadge.className = 'status-badge closed';
      this.statusBadge.innerHTML = `<span class="status-dot"></span> ${nextMessage}`;
    }
  }

  bindFormSubmissions() {
    // 1. Formulário Próprio do Modal
    if (this.modalForm) {
      this.modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('direct-modal-name')?.value || '').trim();
        const phone = (document.getElementById('direct-modal-phone')?.value || '').trim();
        const plan = document.getElementById('direct-modal-plan')?.value || 'Informações Gerais';

        if (!name || !phone) {
          alert('Por favor, informe seu nome e WhatsApp.');
          return;
        }

        const text = `Olá, Rio Fitness Academia! 👋\n\nMeu nome é *${name}* e gostaria de informações sobre matrícula / aula experimental.\n\n📌 *Plano de interesse:* ${plan}\n📱 *Meu contato:* ${phone}\n\nVi através do site oficial da Rio Fitness!`;
        this.openWhatsApp(text);
        this.closeModal();
        this.modalForm.reset();
      });
    }

    // 2. Formulário da Seção de Contato na Página
    if (this.contactForm) {
      this.contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('modal-name-input')?.value || '').trim();
        const phone = (document.getElementById('modal-phone-input')?.value || '').trim();
        const plan = document.getElementById('modal-plan-select')?.value || 'Geral';
        const goal = document.getElementById('modal-goal-select')?.value || 'Saúde e Condicionamento';

        if (!name || !phone) {
          alert('Por favor, preencha seu nome e WhatsApp.');
          return;
        }

        const text = `Olá, Rio Fitness Academia! 👋\n\nMeu nome é *${name}* e gostaria de agendar uma aula experimental / matrícula.\n\n📌 *Plano de interesse:* ${plan}\n🎯 *Objetivo:* ${goal}\n📱 *Meu WhatsApp:* ${phone}\n\nVi através do site oficial!`;
        this.openWhatsApp(text);
        this.contactForm.reset();
      });
    }
  }

  openWhatsApp(message) {
    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${RIO_WHATSAPP_NUMBER}?text=${encoded}`;
    window.open(whatsappUrl, '_blank');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new ModalAndStatusController();
});
