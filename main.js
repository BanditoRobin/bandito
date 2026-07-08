// Main JS for Bandito Memecoin Website

document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll effect
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Navigation Link Scroll Spy
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  // 3. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // 4. Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  mobileMenuToggle.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    if (navMenu.style.display === 'flex') {
      navMenu.style.flexDirection = 'column';
      navMenu.style.position = 'absolute';
      navMenu.style.top = '80px';
      navMenu.style.left = '0';
      navMenu.style.width = '100%';
      navMenu.style.background = 'rgba(6, 9, 14, 0.95)';
      navMenu.style.borderBottom = '1px solid var(--neon-green)';
      navMenu.style.padding = '20px';
      navMenu.style.gap = '16px';
      navMenu.style.alignItems = 'center';
    }
  });

  // Reset menu display on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      navMenu.style.display = '';
      navMenu.style.flexDirection = '';
      navMenu.style.position = '';
      navMenu.style.width = '';
      navMenu.style.background = '';
      navMenu.style.borderBottom = '';
      navMenu.style.padding = '';
      navMenu.style.gap = '';
    }
  });

  // 5. Copy Contract Address
  const copyBtn = document.getElementById('copy-btn');
  const contractAddress = document.getElementById('contract-address').textContent;

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(contractAddress)
      .then(() => {
        copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
        copyBtn.style.backgroundColor = 'var(--neon-green)';
        copyBtn.style.color = '#000';
        
        setTimeout(() => {
          copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
          copyBtn.style.backgroundColor = 'transparent';
          copyBtn.style.color = 'var(--neon-green)';
        }, 2000);
      })
      .catch(err => {
        console.error('Failed to copy: ', err);
      });
  });

  // 6. Interactive Spotlight Stealer / Wanted Poster Generator
  const nameInput = document.getElementById('stealer-name');
  const previewName = document.getElementById('poster-preview-name');
  const btnStealSpotlight = document.getElementById('btn-steal-spotlight');
  const btnDownloadPoster = document.getElementById('btn-download-poster');
  const spotlightOverlay = document.getElementById('spotlight-overlay');
  const spotlightName = document.getElementById('spotlight-alert-name');
  
  // Canvas Elements
  const canvas = document.getElementById('poster-canvas');
  const ctx = canvas.getContext('2d');

  // Input listeners
  nameInput.addEventListener('input', (e) => {
    const rawVal = e.target.value.trim();
    const formattedName = rawVal ? rawVal.toUpperCase() : 'YOUR_NAME';
    previewName.textContent = formattedName;
  });

  // Steal Spotlight animation flow
  btnStealSpotlight.addEventListener('click', () => {
    const nameVal = nameInput.value.trim() || 'CREW_MEMBER';
    spotlightName.textContent = '@' + nameVal.toUpperCase();
    
    // Activate spotlight overlay animation
    spotlightOverlay.style.display = 'flex';
    // Small delay to trigger opacity transition
    setTimeout(() => {
      spotlightOverlay.classList.add('active');
    }, 10);

    // After 4.5 seconds, deactivate spotlight and enable poster download
    setTimeout(() => {
      spotlightOverlay.classList.remove('active');
      setTimeout(() => {
        spotlightOverlay.style.display = 'none';
        btnDownloadPoster.removeAttribute('disabled');
        btnDownloadPoster.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 500);
    }, 4500);
  });

  // Canvas drawing and download
  btnDownloadPoster.addEventListener('click', () => {
    const nameVal = nameInput.value.trim() || 'CREW_MEMBER';
    
    // Draw the poster on canvas
    drawPoster(nameVal.toUpperCase());
  });

  function drawPoster(name) {
    // 1. Setup Canvas dimensions
    const width = 600;
    const height = 900;
    canvas.width = width;
    canvas.height = height;

    // 2. Load the character image first
    const banditoImg = new Image();
    banditoImg.src = '/assets/bandito.png';
    banditoImg.onload = () => {
      // Background: Vintage Paper color
      ctx.fillStyle = '#e5dcc6';
      ctx.fillRect(0, 0, width, height);

      // Dark borders
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#2b261f';
      ctx.strokeRect(20, 20, width - 40, height - 40);
      
      ctx.lineWidth = 2;
      ctx.strokeRect(28, 28, width - 56, height - 56);

      // Draw "WANTED" Header
      ctx.fillStyle = '#2b261f';
      ctx.font = '900 70px "Orbitron", sans-serif';
      ctx.textAlign = 'center';
      ctx.letterSpacing = '8px';
      ctx.fillText('WANTED', width / 2, 110);

      // Draw Header separator line
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(40, 140);
      ctx.lineTo(width - 40, 140);
      ctx.stroke();

      // Draw Bounty tag
      ctx.fillStyle = '#2b261f';
      ctx.fillRect(120, 160, width - 240, 44);
      
      ctx.fillStyle = '#e5dcc6';
      ctx.font = '700 20px "Orbitron", sans-serif';
      ctx.letterSpacing = '2px';
      ctx.fillText('BOUNTY: 10,000,000 $BANDITO', width / 2, 190);

      // Draw Character image border & box
      const imgX = 80;
      const imgY = 230;
      const imgW = width - 160;
      const imgH = 400;

      ctx.fillStyle = '#b0a790';
      ctx.fillRect(imgX, imgY, imgW, imgH);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#2b261f';
      ctx.strokeRect(imgX, imgY, imgW, imgH);

      // Draw Character inside the box (preserving ratio)
      const scale = Math.min(imgW / banditoImg.width, imgH / banditoImg.height);
      const drawW = banditoImg.width * scale;
      const drawH = banditoImg.height * scale;
      const drawX = imgX + (imgW - drawW) / 2;
      const drawY = imgY + (imgH - drawH) / 2;

      // Temporary canvas to apply grayscale & high contrast filter to the image
      const tempCanvas = document.createElement('canvas');
      const tempCtx = tempCanvas.getContext('2d');
      tempCanvas.width = banditoImg.width;
      tempCanvas.height = banditoImg.height;
      tempCtx.drawImage(banditoImg, 0, 0);
      
      // Grayscale/Monochrome filter
      try {
        const imgData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
        const data = imgData.data;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // Grayscale formula
          let v = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          // High contrast formula
          v = (v - 128) * 1.4 + 128;
          v = Math.max(0, Math.min(255, v));
          data[i] = v;     // R
          data[i + 1] = v; // G
          data[i + 2] = v; // B
        }
        tempCtx.putImageData(imgData, 0, 0);
        ctx.drawImage(tempCanvas, drawX, drawY, drawW, drawH);
      } catch (e) {
        // Fallback if image is cross-origin or canvas read fails
        ctx.drawImage(banditoImg, drawX, drawY, drawW, drawH);
      }

      // Draw Footer details
      ctx.fillStyle = '#2b261f';
      ctx.font = '700 18px "Orbitron", sans-serif';
      ctx.letterSpacing = '3px';
      ctx.fillText('CREW MEMBER', width / 2, 690);

      // Draw Name (stylized red bounty hunter style)
      ctx.fillStyle = '#bf2d1b';
      ctx.font = '900 48px "Orbitron", sans-serif';
      ctx.letterSpacing = '2px';
      ctx.fillText(name, width / 2, 755);

      // Draw Motto
      ctx.fillStyle = '#2b261f';
      ctx.font = 'italic 700 18px "Outfit", sans-serif';
      ctx.fillText('"WE STEAL THE SPOTLIGHT"', width / 2, 810);

      // Draw small fine print footer
      ctx.font = '400 12px "Outfit", sans-serif';
      ctx.fillText('ROBINHOOD CHAIN • $BANDITO COIN CREW • 2026', width / 2, 850);

      // Trigger download
      const link = document.createElement('a');
      link.download = `wanted_bandito_${name.toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
  }
});
