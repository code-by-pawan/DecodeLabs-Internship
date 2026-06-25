/**
 * AeroFlow AI - Main JavaScript Controller
 * Clean, modular, production-ready interactive behaviors.
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Initialise Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Hide Skeleton Loader screen
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    });
    // Fallback: hide loader if load event takes too long
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }, 2000);
  }

  // 2. Dark / Light Theme Toggle
  const themeToggleBtn = document.getElementById('theme-toggle');
  const docRoot = document.documentElement;

  // Retrieve cached theme or match system dark mode
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const setTheme = (theme) => {
    docRoot.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  };

  // Set initial theme state
  setTheme(getPreferredTheme());

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = docRoot.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });


  // 3. Mobile Hamburger Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMobileMenu = () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isOpen);
    menuToggle.classList.toggle('open');
    navbar.classList.toggle('open');
    
    // Disable background scroll when menu is active
    document.body.style.overflow = !isOpen ? 'hidden' : '';
  };

  menuToggle.addEventListener('click', toggleMobileMenu);

  // Close navigation menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbar.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // Close menu when clicking outside on viewport
  document.addEventListener('click', (e) => {
    if (navbar.classList.contains('open') && 
        !navbar.contains(e.target) && 
        !menuToggle.contains(e.target)) {
      toggleMobileMenu();
    }
  });


  // 4. Header Scroll Behaviors
  const header = document.querySelector('.header');
  const checkHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', checkHeaderScroll);
  checkHeaderScroll(); // Trigger initially on page load


  // 5. Scroll Reveal animations via IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // 6. Interactive Capabilities Tabs (Services Section)
  const serviceCards = document.querySelectorAll('.service-card');
  const serviceTabs = document.querySelectorAll('.service-tab-content');
  const circleProgress = document.getElementById('circle-progress-bar');

  const activateTab = (tabId) => {
    serviceTabs.forEach(tab => {
      tab.classList.remove('active');
      if (tab.id === `tab-${tabId}`) {
        tab.classList.add('active');
      }
    });

    // Custom animation reset triggers based on active tab
    if (tabId === 'workflows' && circleProgress) {
      // Circumference = 2 * Math.PI * 40 = 251.2
      // Draw to 75% complete: offset = 251.2 * (1 - 0.75) = 62.8
      circleProgress.style.strokeDashoffset = '251.2';
      setTimeout(() => {
        circleProgress.style.strokeDashoffset = '62.8';
      }, 100);
    }
  };

  serviceCards.forEach(card => {
    const handleSelect = () => {
      serviceCards.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-selected', 'false');
      });
      card.classList.add('active');
      card.setAttribute('aria-selected', 'true');
      
      const tabId = card.getAttribute('data-tab');
      activateTab(tabId);
    };

    card.addEventListener('click', handleSelect);
    
    // Add accessibility support for enter key press
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSelect();
      }
    });
  });


  // 7. Stat Counters Increment Loop
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsTriggered = false;

  const runCounterAnimation = () => {
    statNumbers.forEach(stat => {
      const targetValue = parseInt(stat.getAttribute('data-target'), 10);
      let currentValue = 0;
      const duration = 2000; // Animation duration in ms
      const stepTime = Math.max(Math.floor(duration / targetValue), 15);
      
      const counterTimer = setInterval(() => {
        currentValue += 1;
        stat.textContent = currentValue + (stat.getAttribute('data-target') === '99' ? '%' : '+');
        
        if (currentValue >= targetValue) {
          stat.textContent = targetValue + (stat.getAttribute('data-target') === '99' ? '%' : '+');
          clearInterval(counterTimer);
        }
      }, stepTime);
    });
  };

  // Observe statistics section to trigger animations
  const statsSection = document.querySelector('.stats-grid');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsTriggered) {
          runCounterAnimation();
          statsTriggered = true;
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    statsObserver.observe(statsSection);
  }


  // 8. Testimonials Carousel Slider
  const track = document.getElementById('testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  let currentSlideIndex = 0;
  let autoplayInterval;

  const updateSliderPosition = (index) => {
    track.style.transform = `translateX(-${index * 100}%)`;
    
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
    currentSlideIndex = index;
  };

  const startAutoplay = () => {
    autoplayInterval = setInterval(() => {
      let nextIndex = (currentSlideIndex + 1) % slides.length;
      updateSliderPosition(nextIndex);
    }, 5000);
  };

  const stopAutoplay = () => {
    clearInterval(autoplayInterval);
  };

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopAutoplay();
      const index = parseInt(dot.getAttribute('data-index'), 10);
      updateSliderPosition(index);
      startAutoplay();
    });
  });

  // Track hover to pause slider rotation
  const sliderContainer = document.getElementById('testimonial-slider');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoplay);
    sliderContainer.addEventListener('mouseleave', startAutoplay);
  }

  startAutoplay(); // Start slider automatically


  // 9. FAQ Accordion Panels
  const faqButtons = document.querySelectorAll('.faq-question-btn');

  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const faqItem = btn.parentElement;
      const answer = faqItem.querySelector('.faq-answer');
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      
      // Close all other FAQ items for cleaner presentation
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
          item.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
          item.querySelector('.faq-answer').style.maxHeight = null;
        }
      });

      // Toggle current item
      faqItem.classList.toggle('active');
      btn.setAttribute('aria-expanded', !isExpanded);
      
      if (!isExpanded) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        answer.style.maxHeight = null;
      }
    });
  });


  // 10. Contact Form Validation and Success Animation
  const form = document.getElementById('contact-form');
  const successOverlay = document.getElementById('form-success');
  const resetFormBtn = document.getElementById('reset-form-btn');

  const validateInput = (input) => {
    const group = input.closest('.form-group');
    let isValid = true;

    if (input.required && !input.value.trim()) {
      isValid = false;
    }

    if (input.type === 'email' && input.value.trim()) {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      isValid = emailRegex.test(input.value.trim());
    }

    if (!isValid) {
      group.classList.add('has-error');
    } else {
      group.classList.remove('has-error');
    }

    return isValid;
  };

  const inputs = form.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateInput(input));
    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('has-error')) {
        validateInput(input);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isFormValid = true;

    inputs.forEach(input => {
      const isValid = validateInput(input);
      if (!isValid) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      // Simulate form submission status via API delay
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending inquiry...';

      setTimeout(() => {
        successOverlay.classList.add('active');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        form.reset();
      }, 1500);
    }
  });

  resetFormBtn.addEventListener('click', () => {
    successOverlay.classList.remove('active');
  });


  // 11. Back to Top Action
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  // 12. Dynamic Active Link highlighting in Navigation Menu on Scroll
  const sections = document.querySelectorAll('section, header');
  const navItems = document.querySelectorAll('.nav-link');

  const highlightNavOnScroll = () => {
    let currentActiveSectionId = 'home';
    const scrollPosition = window.scrollY + 200; // Offset for sticky navbar

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        if (sectionId) {
          currentActiveSectionId = sectionId;
        }
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      const href = item.getAttribute('href').substring(1);
      if (href === currentActiveSectionId) {
        item.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll);
  highlightNavOnScroll(); // Trigger initially
});
