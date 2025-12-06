// Premium portfolio JS
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('mainNav');

  hamburger.addEventListener('click', () => {
    if (nav.style.display === 'flex') {
      nav.style.display = '';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '68px';
      nav.style.right = '20px';
      nav.style.background = 'rgba(2,6,12,0.95)';
      nav.style.padding = '12px';
      nav.style.borderRadius = '12px';
      nav.style.zIndex = 120;
    }
  });

  // Typing effect
  const phrases = [
    "Full-Stack Developer",
    "BCA Student — VSSD College",
    "Ecommerce • EMR • Tools"
  ];
  const typedEl = document.getElementById('typed');
  let pIndex = 0, cIndex = 0, forward = true;

  function tick() {
    const text = phrases[pIndex];
    if (forward) {
      cIndex++;
      if (cIndex > text.length) { forward = false; setTimeout(tick, 900); return; }
    } else {
      cIndex--;
      if (cIndex < 0) { forward = true; pIndex = (pIndex + 1) % phrases.length; setTimeout(tick, 200); return; }
    }
    typedEl.textContent = text.slice(0, cIndex);
    setTimeout(tick, forward ? 90 : 40);
  }
  tick();

  // Scroll reveal simple
  const revealEls = document.querySelectorAll('.glass, .project, .skill-card, .test-card, .stat');
  function reveal() {
    const top = window.innerHeight * 0.9;
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < top) {
        el.style.transform = 'translateY(0)';
        el.style.opacity = 1;
      } else {
        el.style.transform = 'translateY(18px)';
        el.style.opacity = 0;
      }
    });
  }
  reveal();
  window.addEventListener('scroll', reveal);
  window.addEventListener('resize', reveal);

  // Animate meters
  const meters = document.querySelectorAll('.meter span');
  function animateMeters() {
    meters.forEach(span => {
      const rect = span.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        // width already set inline in CSS styles, leave it
      }
    });
  }
  animateMeters();
  window.addEventListener('scroll', animateMeters);

  // Resume download (main nav button)
  const resumeBtn = document.getElementById('downloadResume');
  const resumeCta = document.getElementById('downloadResumeCta');

  function triggerResumeDownload() {
    // Path: assets/handwritten_resume_updated.pdf (must exist)
    const url = "https://drive.google.com/uc?export=view&id=177k3v_Z1YTyccR-Z36JyZPaXYtjoq6Zj";
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Harsh_Vardhan_Tiwari_Handwritten_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  resumeBtn.addEventListener('click', triggerResumeDownload);
  if (resumeCta) resumeCta.addEventListener('click', triggerResumeDownload);

  // Contact form (fake send for demo)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!name || !email || !message) {
        status.textContent = 'Please fill all fields.';
        return;
      }
      status.textContent = 'Sending message...';
      setTimeout(() => {
        status.textContent = 'Message sent — I will reply at tiwariharsh01678@gmail.com';
        form.reset();
      }, 1200);
    });
  }

  // Close mobile nav on link click
  document.querySelectorAll('#mainNav a').forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth < 820) nav.style.display = '';
    });
  });
});