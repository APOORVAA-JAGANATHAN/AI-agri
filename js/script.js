document.addEventListener('DOMContentLoaded', () => {
  const loginCard = document.getElementById('loginCard');
  const loginForm = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const loginBtn = document.getElementById('loginBtn');
  const btnText = loginBtn ? loginBtn.querySelector('.btn-text') : null;
  const usernameGroup = document.getElementById('usernameGroup');
  const passwordGroup = document.getElementById('passwordGroup');
  const usernameError = document.getElementById('usernameError');
  const passwordError = document.getElementById('passwordError');
  const toastContainer = document.getElementById('toastContainer');

  function showToast(type, title, message, duration = 3500) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const iconClass = type === 'success' ? 'fa-circle-check' : 'fa-circle-xmark';
    
    toast.innerHTML = `
      <i class="fa-solid ${iconClass} toast-icon"></i>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-msg">${message}</div>
      </div>
      <button class="toast-close"><i class="fa-solid fa-xmark"></i></button>
      <div class="toast-progress" style="animation: toastProgress ${duration}ms linear forwards;"></div>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    const closeBtn = toast.querySelector('.toast-close');
    if (closeBtn) closeBtn.addEventListener('click', () => toast.remove());
    setTimeout(() => toast.remove(), duration);
  }

  if (usernameInput) usernameInput.focus();

  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener('click', () => {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      const icon = togglePasswordBtn.querySelector('i');
      if (type === 'text') {
        icon.className = 'fa-solid fa-eye-slash';
      } else {
        icon.className = 'fa-solid fa-eye';
      }
    });
  }

  function validateUsername() {
    const val = usernameInput.value.trim();
    if (val === '') {
      usernameGroup.classList.add('is-invalid');
      if (usernameError) usernameError.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Username cannot be empty';
      return false;
    } else if (val.length < 4) {
      usernameGroup.classList.add('is-invalid');
      if (usernameError) usernameError.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Username must be at least 4 characters';
      return false;
    }
    usernameGroup.classList.remove('is-invalid');
    usernameGroup.classList.add('is-valid');
    if (usernameError) usernameError.innerHTML = '';
    return true;
  }

  function validatePassword() {
    const val = passwordInput.value;
    if (val === '') {
      passwordGroup.classList.add('is-invalid');
      if (passwordError) passwordError.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Password cannot be empty';
      return false;
    } else if (val.length < 8) {
      passwordGroup.classList.add('is-invalid');
      if (passwordError) passwordError.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Password must be at least 8 characters';
      return false;
    }
    passwordGroup.classList.remove('is-invalid');
    passwordGroup.classList.add('is-valid');
    if (passwordError) passwordError.innerHTML = '';
    return true;
  }

  function checkFormValidity() {
    const uValid = usernameInput.value.trim().length >= 4;
    const pValid = passwordInput.value.length >= 8;
    if (uValid && pValid) {
      loginBtn.removeAttribute('disabled');
    } else {
      loginBtn.setAttribute('disabled', 'true');
    }
  }

  if (usernameInput) {
    usernameInput.addEventListener('input', () => { validateUsername(); checkFormValidity(); });
  }
  if (passwordInput) {
    passwordInput.addEventListener('input', () => { validatePassword(); checkFormValidity(); });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const uValid = validateUsername();
      const pValid = validatePassword();
      if (!uValid || !pValid) return;

      loginBtn.classList.add('loading');
      loginBtn.setAttribute('disabled', 'true');
      if (btnText) btnText.textContent = 'Signing In...';

      setTimeout(() => {
        const u = usernameInput.value.trim();
        const p = passwordInput.value;
        if (u === 'admin' && p === 'admin123') {
          const authUser = {
            username: 'admin',
            name: 'Harikrishnan',
            email: 'harikrishnan@apoorvaa.io',
            role: 'Frontend AI Engineer',
            avatar: 'H',
            token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkhhcmlrcmlzaG5hbiIsImlhdCI6MTUxNjIzOTAyMn0',
            loginTime: 'Today at ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            ipAddress: '192.168.1.104 (Protected)'
          };

          sessionStorage.setItem('isAuthenticated', 'true');
          sessionStorage.setItem('authUser', JSON.stringify(authUser));

          showToast('success', 'Authentication Success', 'Redirecting to Dashboard...');
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 800);
        } else {
          loginBtn.classList.remove('loading');
          loginBtn.removeAttribute('disabled');
          if (btnText) btnText.textContent = 'Sign In';
          showToast('error', 'Auth Failed', 'Invalid credentials! Try admin / admin123');
        }
      }, 1500);
    });
  }
});
