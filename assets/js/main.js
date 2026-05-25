document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Price Toggle Logic
  const priceToggleBtn = document.getElementById('priceToggle');
  let isYearly = false;
  if (priceToggleBtn) {
    priceToggleBtn.addEventListener('click', () => {
      isYearly = !isYearly;
      document.querySelectorAll('.price').forEach(el => {
        const monthPrice = el.getAttribute('data-month');
        const yearPrice = el.getAttribute('data-year');
        el.textContent = isYearly ? yearPrice : monthPrice;
      });
      priceToggleBtn.textContent = isYearly ? 'Anual ativo (50% OFF)' : 'Mensal / Anual 50% OFF';
    });
  }

  // Scroll Animations (Intersection Observer)
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    animObserver.observe(el);
  });

  // Mobile Drawer Menu Logic
  const openMenuBtn = document.getElementById('openMobileMenu');
  const closeMenuBtn = document.getElementById('closeMobileMenu');
  const drawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const drawer = document.getElementById('mobileDrawer');

  function openDrawer() {
    drawerBackdrop?.classList.add('active');
    drawer?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawerBackdrop?.classList.remove('active');
    drawer?.classList.remove('active');
    document.body.style.overflow = '';
  }

  openMenuBtn?.addEventListener('click', openDrawer);
  closeMenuBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);

  // Close drawer on clicking links inside it
  drawer?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Custom Video Player Logic
  const video = document.getElementById('commercialVideo');
  const playOverlay = document.getElementById('videoPlayOverlay');

  if (video && playOverlay) {
    playOverlay.addEventListener('click', () => {
      video.play();
      playOverlay.style.opacity = '0';
      setTimeout(() => {
        playOverlay.style.display = 'none';
      }, 400);
    });

    video.addEventListener('click', () => {
      video.pause();
      playOverlay.style.display = 'flex';
      // force reflow
      playOverlay.offsetHeight;
      playOverlay.style.opacity = '1';
    });

    video.addEventListener('ended', () => {
      playOverlay.style.display = 'flex';
      playOverlay.offsetHeight;
      playOverlay.style.opacity = '1';
      video.load(); // Reset video
    });
  }

  // Lead Modal Logic
  const leadModalBackdrop = document.getElementById('leadModalBackdrop');
  const closeLeadModalBtn = document.getElementById('closeLeadModal');
  const leadForm = document.getElementById('leadForm');
  const leadSuccessMsg = document.getElementById('leadSuccessMsg');
  const triggerBtns = document.querySelectorAll('.trigger-lead-modal');

  function openLeadModal(e) {
    if (e) e.preventDefault();
    leadModalBackdrop?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLeadModal() {
    leadModalBackdrop?.classList.remove('active');
    document.body.style.overflow = '';
    // reset form states after modal transition
    setTimeout(() => {
      if (leadForm && leadSuccessMsg) {
        leadForm.style.display = 'block';
        leadSuccessMsg.style.display = 'none';
        leadForm.reset();
      }
    }, 400);
  }

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', openLeadModal);
  });

  closeLeadModalBtn?.addEventListener('click', closeLeadModal);
  leadModalBackdrop?.addEventListener('click', (e) => {
    if (e.target === leadModalBackdrop) {
      closeLeadModal();
    }
  });

  // Handle Lead Form Submission
  leadForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('leadName')?.value;
    const email = document.getElementById('leadEmail')?.value;
    const phone = document.getElementById('leadPhone')?.value;
    const platform = document.getElementById('leadPlatform')?.value;

    console.log('Lead Captured:', { name, email, phone, platform });

    // Transition to success state
    leadForm.style.display = 'none';
    if (leadSuccessMsg) {
      leadSuccessMsg.style.display = 'block';
    }

    // Optional: Redirect to WhatsApp with a prefilled message after 2.5 seconds
    setTimeout(() => {
      const message = encodeURIComponent(`Olá! Me chamei ${name}. Acabei de me cadastrar para o teste gratuito de 7 dias do Poker Lobbys usando o email ${email}. Gostaria de ativar meu acesso para a plataforma ${platform}!`);
      window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
      closeLeadModal();
    }, 2500);
  });
});
