/**
 * AI Career Coach - Dashboard Interactive & Authentication Engine
 * Handles: Session Auth Verification, Dynamic User Details Population,
 *           Sidebar Toggle, Dark/Light Mode, Time-Based Greetings,
 *           Live Clock, Counter Animations, Progress Bar Fills, Dropdowns, Toast Alerts.
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const themeToggle = document.getElementById('themeToggle');
  const realtimeClock = document.getElementById('realtimeClock');
  const heroGreeting = document.getElementById('heroGreeting');
  const profileBtn = document.getElementById('profileBtn');
  const profileDropdown = document.getElementById('profileDropdown');
  const notifBtn = document.getElementById('notifBtn');
  const notifDropdown = document.getElementById('notifDropdown');
  const toastContainer = document.getElementById('toastContainer');
  const logoutBtn = document.getElementById('logoutBtn');
  const dropdownLogoutBtn = document.getElementById('dropdownLogoutBtn');
  const revokeSessionBtn = document.getElementById('revokeSessionBtn');

  /* ==========================================================================
     1. Toast Notification Engine
     ========================================================================== */
  function showToast(type, title, message, duration = 3500) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const iconClass = type === 'success' ? 'fa-circle-check' : (type === 'warning' ? 'fa-triangle-exclamation' : 'fa-circle-info');
    
    toast.innerHTML = `
      <i class="fa-solid ${iconClass} toast-icon"></i>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-msg">${message}</div>
      </div>
      <button class="toast-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      <div class="toast-progress" style="animation: toastProgress ${duration}ms linear forwards;"></div>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);

    const closeBtn = toast.querySelector('.toast-close');
    if (closeBtn) closeBtn.addEventListener('click', () => dismissToast(toast));

    setTimeout(() => dismissToast(toast), duration);
  }

  function dismissToast(toast) {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }

  /* ==========================================================================
     2. Authentication & Session Handling
     ========================================================================== */
  const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true';
  const authUserDataStr = sessionStorage.getItem('authUser');
  let authUser = null;

  if (isAuthenticated && authUserDataStr) {
    try {
      authUser = JSON.parse(authUserDataStr);
    } catch (e) {
      console.error('Failed to parse auth user data', e);
    }
  }

  if (!authUser) {
    authUser = {
      username: 'admin',
      name: 'Harikrishnan',
      email: 'harikrishnan@apoorvaa.io',
      role: 'Frontend AI Engineer',
      avatar: 'H',
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkhhcmlrcmlzaG5hbiIsImlhdCI6MTUxNjIzOTAyMn0',
      loginTime: 'Today at ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ipAddress: '192.168.1.104 (Encrypted)'
    };
  } else {
    showToast('success', 'Authenticated Session', `Welcome back, ${authUser.name || authUser.username}!`);
  }

  // Populate Dynamic Elements in Dashboard
  const usernameDisplay = document.getElementById('usernameDisplay');
  const emailDisplay = document.getElementById('emailDisplay');
  const roleDisplay = document.getElementById('roleDisplay');
  const userRoleDetail = document.getElementById('userRoleDetail');
  const avatarDisplay = document.getElementById('avatarDisplay');
  const tokenDisplay = document.getElementById('tokenDisplay');
  const loginTimeDisplay = document.getElementById('loginTimeDisplay');
  const ipDisplay = document.getElementById('ipDisplay');

  const displayName = authUser.name || authUser.username;

  if (usernameDisplay) usernameDisplay.textContent = displayName;
  if (emailDisplay) emailDisplay.textContent = authUser.email;
  if (roleDisplay) roleDisplay.textContent = authUser.role;
  if (userRoleDetail) userRoleDetail.textContent = authUser.role;
  if (avatarDisplay) avatarDisplay.textContent = displayName.charAt(0).toUpperCase();
  if (tokenDisplay) tokenDisplay.textContent = authUser.token ? authUser.token.substring(0, 24) + '...' : 'SECURE_JWT_TOKEN';
  if (loginTimeDisplay) loginTimeDisplay.textContent = authUser.loginTime || 'Just now';
  if (ipDisplay) ipDisplay.textContent = authUser.ipAddress || '192.168.1.104';

  function handleLogout(e) {
    if (e) e.preventDefault();
    sessionStorage.removeItem('isAuthenticated');
    sessionStorage.removeItem('authUser');
    showToast('warning', 'Logged Out', 'Session terminated securely.');
    setTimeout(() => {
      window.location.href = window.location.pathname.includes('/project/') ? 'index.html' : 'project/index.html';
    }, 800);
  }

  if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
  if (dropdownLogoutBtn) dropdownLogoutBtn.addEventListener('click', handleLogout);

  if (revokeSessionBtn) {
    revokeSessionBtn.addEventListener('click', () => {
      showToast('warning', 'Sessions Revoked', 'All active session tokens cleared.');
    });
  }

  /* ==========================================================================
     3. Sidebar Collapse / Expand Toggle
     ========================================================================== */
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
      const isCollapsed = sidebar.classList.contains('collapsed');
      localStorage.setItem('sidebarCollapsed', isCollapsed);
    });

    if (localStorage.getItem('sidebarCollapsed') === 'true') {
      sidebar.classList.add('collapsed');
    }
  }

  /* ==========================================================================
     4. Dark / Light Theme Toggle
     ========================================================================== */
  if (themeToggle) {
    const icon = themeToggle.querySelector('i');

    function applyTheme(theme) {
      document.body.setAttribute('data-theme', theme);
      localStorage.setItem('dashboardTheme', theme);
      if (icon) {
        if (theme === 'light') {
          icon.className = 'fa-solid fa-sun';
          themeToggle.setAttribute('title', 'Switch to Dark Mode');
        } else {
          icon.className = 'fa-solid fa-moon';
          themeToggle.setAttribute('title', 'Switch to Light Mode');
        }
      }
    }

    const savedTheme = localStorage.getItem('dashboardTheme') || 'dark';
    applyTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
      const current = document.body.getAttribute('data-theme') || 'dark';
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      showToast('info', 'Theme Updated', `Switched to ${nextTheme.toUpperCase()} mode.`);
    });
  }

  /* ==========================================================================
     5. Time-Based Greetings & Real-time Clock
     ========================================================================== */
  function updateTimeAndGreeting() {
    const now = new Date();
    const hours = now.getHours();

    let greetingStr = 'Good Morning';
    if (hours >= 12 && hours < 18) {
      greetingStr = 'Good Afternoon';
    } else if (hours >= 18) {
      greetingStr = 'Good Evening';
    }

    if (heroGreeting) {
      heroGreeting.innerHTML = `${greetingStr}, ${displayName} <span class="wave">👋</span>`;
    }

    if (realtimeClock) {
      const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
      const dateOptions = { weekday: 'short', month: 'short', day: 'numeric' };
      realtimeClock.textContent = `${now.toLocaleDateString('en-US', dateOptions)} • ${now.toLocaleTimeString('en-US', timeOptions)}`;
    }
  }

  updateTimeAndGreeting();
  setInterval(updateTimeAndGreeting, 1000);

  /* ==========================================================================
     6. Animated Number Counters
     ========================================================================== */
  const counterElements = document.querySelectorAll('.count-number');
  
  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-target'));
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1500;
    const start = 0;
    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(start + (target - start) * easeProgress);

      el.textContent = `${prefix}${currentValue}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  const observerOptions = { threshold: 0.2 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  counterElements.forEach(el => observer.observe(el));

  /* ==========================================================================
     7. Progress Bar Width Animations
     ========================================================================== */
  const progressFills = document.querySelectorAll('.progress-fill');
  
  setTimeout(() => {
    progressFills.forEach(fill => {
      const targetWidth = fill.getAttribute('data-width') || '0%';
      fill.style.width = targetWidth;
    });
  }, 300);

  /* ==========================================================================
     8. Dropdown Interactions
     ========================================================================== */
  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle('show');
      if (notifDropdown) notifDropdown.classList.remove('show');
    });
  }

  if (notifBtn && notifDropdown) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifDropdown.classList.toggle('show');
      if (profileDropdown) profileDropdown.classList.remove('show');
    });
  }

  document.addEventListener('click', () => {
    if (profileDropdown) profileDropdown.classList.remove('show');
    if (notifDropdown) notifDropdown.classList.remove('show');
  });

  /* ==========================================================================
     9. Job Save & Quick Actions
     ========================================================================== */
  const saveJobBtns = document.querySelectorAll('.btn-save-job');
  saveJobBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const icon = this.querySelector('i');
      if (icon.classList.contains('fa-regular')) {
        icon.className = 'fa-solid fa-bookmark';
        this.style.color = 'var(--color-cyan)';
        showToast('success', 'Job Saved', 'Position added to your bookmarked career list.');
      } else {
        icon.className = 'fa-regular fa-bookmark';
        this.style.color = 'var(--text-muted)';
        showToast('info', 'Job Removed', 'Removed from saved positions.');
      }
    });
  });

  const applyBtns = document.querySelectorAll('.btn-apply-job');
  applyBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      showToast('success', 'Application Submitted', 'Your AI-tailored resume was submitted successfully!');
      this.textContent = 'Applied ✓';
      this.style.background = 'var(--color-success)';
      this.setAttribute('disabled', 'true');
    });
  });

  /* ==========================================================================
     10. Interactive Particles Background
     ========================================================================== */
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let particles = [];

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 2 + 1;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 242, 254, 0.3)';
        ctx.fill();
      }
    }

    function init() {
      particles = [];
      for (let i = 0; i < 40; i++) particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }

    init();
    animate();
  }
});
