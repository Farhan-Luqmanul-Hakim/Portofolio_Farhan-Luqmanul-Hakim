/* ==========================================================================
   FARHAN LUQMANUL HAKIM - PORTFOLIO INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DYNAMIC TYPING EFFECT
  const typingElement = document.getElementById('typing-text');
  const phrases = [
    'Agrotechnology Specialist',
    'GIS & Remote Sensing Analyst',
    'Hydrological Modeling Specialist (SWAT+)',
    'Precision Agriculture & Agritech Enthusiast',
    'Project Manager & Leadership Leader'
  ];
  
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 90;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typeSpeed = 2000; // Pause at end of phrase
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400; // Pause before new phrase
    }

    setTimeout(typeEffect, typeSpeed);
  }

  if (typingElement) {
    typeEffect();
  }

  // 2. NAVBAR SCROLL EFFECT & MOBILE MENU TOGGLE
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      backToTopBtn.classList.add('visible');
    } else {
      navbar.classList.remove('scrolled');
      backToTopBtn.classList.remove('visible');
    }
  });

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    // Close menu when link clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (menuToggle.querySelector('i')) {
          menuToggle.querySelector('i').className = 'fa-solid fa-bars';
        }
      });
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. THEME TOGGLE (Dark / Light)
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const icon = themeToggleBtn.querySelector('i');
      if (document.body.classList.contains('light-theme')) {
        icon.className = 'fa-solid fa-moon';
      } else {
        icon.className = 'fa-solid fa-sun';
      }
    });
  }

  // 4. ANIMATED STAT COUNTERS ON SCROLL
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  function checkStatScroll() {
    if (animatedStats) return;
    const statsSection = document.querySelector('.stats-grid');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.85) {
      animatedStats = true;
      statNumbers.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        const duration = 2000;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          stat.textContent = isDecimal ? current.toFixed(2) : Math.floor(current).toLocaleString();
          if (stat.getAttribute('data-suffix')) {
            stat.textContent += stat.getAttribute('data-suffix');
          }
        }, stepTime);
      });
    }
  }

  window.addEventListener('scroll', checkStatScroll);
  checkStatScroll(); // initial check

  // 5. PROJECT CATEGORY FILTERING
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCat === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // 6. PDF SLIDE VIEWER MODAL (44 Pages Slider)
  const pdfModal = document.getElementById('pdf-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const slideImage = document.getElementById('slide-image');
  const slideTitle = document.getElementById('slide-title');
  const slideCounter = document.getElementById('slide-counter');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');

  let currentSlide = 1;
  const totalSlides = 44;

  const pageTitles = {
    1: "Cover - Portofolio Farhan Luqmanul Hakim 2026",
    2: "About Me - Tentang Farhan Luqmanul Hakim",
    3: "Education - S1 Agroteknologi Universitas Padjadjaran (IPK 3.84)",
    4: "Program MAGENTA PT Pupuk Kujang Cikampek",
    5: "Kegiatan Proyek Agriteknologi - PT Pupuk Kujang (Drone Agras T50)",
    6: "Output Proyek Agriteknologi - Preci-X Recommendation",
    7: "Sertifikat Magang MAGENTA PT Pupuk Kujang (Nilai: 95.3)",
    8: "Project Kementan - Model Builder KML/KMZ to SHP ~10.000 Data",
    9: "Project Kementan - Pemodelan SWAT+ DAS Cimanuk Hulu",
    10: "Project Kementan - Watershed Water & Sediment Budget SWAT+",
    11: "Project Kementan - Projection & Animation Mesuji Watershed",
    12: "Teaching Assistant - Instrumen Survei & Akuisisi Data (Drone Matrice 350 RTK)",
    13: "Teaching Assistant - Pengembangan Modul Praktikum GIS & LecoS",
    14: "Teaching Assistant - Asisten Proyek & Survei Lanskap Guha Pawon",
    15: "OBIA Machine Learning - Identification of Gully Erosion",
    16: "OBIA Machine Learning - Administrative Map & Contours Analysis",
    17: "OBIA Machine Learning - Orthomosaic AOI & Sample Training/Validation",
    18: "OBIA Machine Learning - Naive Bayes & Decision Tree Model Analysis",
    19: "Agisoft & Pix4D - Drone Data Mapping (Orthomosaic & DTM DEM)",
    20: "Hydrological Modeling - TETIS 9.1 Correction Factors",
    21: "Hydrological Modeling - HEC-RAS Demak 2024 Flood Modeling",
    22: "GIS Analysis - Peta Tematik Administrasi, Tanah, Genangan & Penggunaan Lahan",
    23: "Certificate - TOEFL Test Brighten English (Score: 603)",
    24: "Certificate - BEM KMFP 2023 & Project Officer Leadership",
    25: "Certificate - IP Bootcamp ArcGIS Pro & Public Speaking",
    26: "Organization - Staff KPSDM BEM KMFP UNPAD (Best Staff)",
    27: "Organization - Program Kerja Pengembangan Sumber Daya Mahasiswa",
    28: "Organization - Jenjang Kaderisasi Mahasiswa",
    29: "Organization - Upgrading Leadership Media Content",
    30: "Organization - Merancang Nilai Muatan GBHPK",
    31: "My Projects Showcase Divider",
    32: "My Project - School Of Leader XVII (Publication & Documentation)",
    33: "My Project - School Of Leader XVII (Content Strategy & Aftermovie)",
    34: "My Project - PERIPI KOMDA JABAR (International Seminar)",
    35: "My Project - PERIPI KOMDA JABAR (Baihaki Awards & Booth Concept)",
    36: "My Project - LEATRATURE KMFP (Steering Committee)",
    37: "My Project - LEATRATURE KMFP (Concept & Oprec Management)",
    38: "My Project - PROTRATURE KMFP (Project Officer Seminar Series)",
    39: "My Project - PROTRATURE KMFP (Rundown & Budget Realization)",
    40: "My Project - ACTPRO (Project Officer & School Survey)",
    41: "My Project - ACTPRO (Creative Waste Recycling at SDN Ciluluk 2)",
    42: "Hard Skills & Soft Skills Inventory",
    43: "My Contact & Social Media Links",
    44: "Thank You - Portofolio Farhan Luqmanul Hakim"
  };

  window.openPdfModal = function(pageNumber = 1) {
    currentSlide = Math.max(1, Math.min(totalSlides, pageNumber));
    updateSlide();
    pdfModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function updateSlide() {
    if (!slideImage) return;
    slideImage.src = `assets/pages/page_${currentSlide}.jpg`;
    if (slideTitle) slideTitle.textContent = pageTitles[currentSlide] || `Page ${currentSlide}`;
    if (slideCounter) slideCounter.textContent = `Halaman ${currentSlide} dari ${totalSlides}`;
  }

  function prevSlide() {
    currentSlide = currentSlide > 1 ? currentSlide - 1 : totalSlides;
    updateSlide();
  }

  function nextSlide() {
    currentSlide = currentSlide < totalSlides ? currentSlide + 1 : 1;
    updateSlide();
  }

  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      pdfModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }

  // Keyboard arrow navigation for PDF slide viewer
  document.addEventListener('keydown', (e) => {
    if (pdfModal && pdfModal.classList.contains('active')) {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'Escape') {
        pdfModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    }
  });

  // 7. CONTACT FORM WHATSAPP INTEGRATION
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !message) {
        alert('Mohon isi nama dan pesan Anda.');
        return;
      }

      const waText = `Halo Farhan,%0A%0ASaya: ${encodeURIComponent(name)} (${encodeURIComponent(email)})%0ASubjek: ${encodeURIComponent(subject)}%0A%0APesan:%0A${encodeURIComponent(message)}`;
      const waUrl = `https://wa.me/6287716431930?text=${waText}`;

      window.open(waUrl, '_blank');
    });
  }
});
