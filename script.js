// EU Youth Fest Hackathon — Interactive Script

document.addEventListener('DOMContentLoaded', () => {
  // Privacy Policy Acceptance Modal Logic
  const privacyModal = document.getElementById('privacyModal');
  const acceptPrivacyBtn = document.getElementById('acceptPrivacyBtn');

  if (privacyModal && acceptPrivacyBtn) {
    const hasAccepted = localStorage.getItem('privacy_accepted');

    if (!hasAccepted) {
      privacyModal.classList.add('active');
      document.body.classList.add('modal-open');
    }

    acceptPrivacyBtn.addEventListener('click', () => {
      localStorage.setItem('privacy_accepted', 'true');
      privacyModal.classList.remove('active');
      document.body.classList.remove('modal-open');
    });
  }

  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const isExpanded = navLinks.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // FAQ Accordion Toggle
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(button => {
    button.addEventListener('click', () => {
      const item = button.parentElement;
      const isOpen = item.classList.contains('active');

      // Close all other accordion items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherBtn = otherItem.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      // Toggle current item
      if (!isOpen) {
        item.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
      } else {
        button.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Contact Form Submission Handling
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name')?.value || '';
      sessionStorage.setItem('contact_submitted', 'true');
      sessionStorage.setItem('contact_name', name);

      window.location.href = 'thank-you.html';
    });
  }

  // Active link highlighting on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.style.color = 'var(--color-accent)';
        } else {
          navLink.style.color = 'var(--color-text)';
        }
      }
    });
  });
});
