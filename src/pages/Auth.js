// ============================================
// PLANORA — Login / Signup Page
// ============================================

import { loginWithEmail, signupWithEmail, loginWithGoogle } from '../firebase.js';
import { store } from '../store.js';

export function renderAuth(onAuthSuccess) {
  const container = document.createElement('div');
  let isSignup = false;
  let isLoading = false;

  function render() {
    container.innerHTML = `
      <div class="auth-container">
        <!-- Logo -->
        <div class="auth-logo">
          <div class="auth-logo-icon">
            <i data-lucide="sparkles" style="width:32px;height:32px;color:white"></i>
          </div>
          <div class="auth-logo-title">Planora</div>
          <div class="auth-logo-subtitle">Your AI-powered smart scheduler</div>
        </div>

        <!-- Auth Card -->
        <div class="auth-card">
          <div class="auth-card-title">${isSignup ? 'Create Account' : 'Welcome Back'}</div>
          <div class="auth-card-subtitle">${isSignup ? 'Start your productivity journey' : 'Sign in to continue your journey'}</div>

          <!-- Error/Success message area -->
          <div id="auth-message"></div>

          <!-- Form -->
          <form class="auth-form" id="auth-form">
            <!-- Name field (signup only) -->
            <div class="auth-input-group auth-name-field ${isSignup ? 'visible' : ''}" id="name-field-group">
              <label for="auth-name">Full Name</label>
              <div class="auth-input-wrapper">
                <i data-lucide="user" class="auth-input-icon" style="width:18px;height:18px"></i>
                <input 
                  type="text" 
                  id="auth-name" 
                  class="auth-input" 
                  placeholder="Enter your name"
                  autocomplete="name"
                  ${isSignup ? '' : 'tabindex="-1"'}
                />
              </div>
            </div>

            <!-- Email -->
            <div class="auth-input-group">
              <label for="auth-email">Email Address</label>
              <div class="auth-input-wrapper">
                <i data-lucide="mail" class="auth-input-icon" style="width:18px;height:18px"></i>
                <input 
                  type="email" 
                  id="auth-email" 
                  class="auth-input" 
                  placeholder="you@example.com"
                  autocomplete="email"
                  required 
                />
              </div>
            </div>

            <!-- Password -->
            <div class="auth-input-group">
              <label for="auth-password">Password</label>
              <div class="auth-input-wrapper">
                <i data-lucide="lock" class="auth-input-icon" style="width:18px;height:18px"></i>
                <input 
                  type="password" 
                  id="auth-password" 
                  class="auth-input" 
                  placeholder="${isSignup ? 'Min 6 characters' : 'Enter your password'}"
                  autocomplete="${isSignup ? 'new-password' : 'current-password'}"
                  required 
                  minlength="6"
                />
                <button type="button" class="auth-toggle-password" id="toggle-password">
                  <i data-lucide="eye" style="width:18px;height:18px" id="eye-icon"></i>
                </button>
              </div>
            </div>

            <!-- Submit Button -->
            <button type="submit" class="auth-btn-primary" id="auth-submit-btn" ${isLoading ? 'disabled' : ''}>
              ${isLoading ? '<span class="spinner"></span>' : ''}
              ${isLoading ? 'Please wait...' : (isSignup ? 'Create Account' : 'Sign In')}
            </button>
          </form>

          <!-- Divider -->
          <div class="auth-divider">
            <span>or continue with</span>
          </div>

          <!-- Google Sign In -->
          <button class="auth-btn-google" id="google-signin-btn" ${isLoading ? 'disabled' : ''}>
            <svg class="google-icon" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <!-- Toggle Login/Signup -->
          <div class="auth-footer">
            ${isSignup 
              ? 'Already have an account? <button id="switch-auth-mode">Sign In</button>' 
              : "Don't have an account? <button id=\"switch-auth-mode\">Create Account</button>"
            }
          </div>

          <!-- Terms -->
          <div class="auth-terms">
            By continuing, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
    `;

    // --- Event Listeners ---
    setTimeout(() => {
      // Toggle password visibility
      const toggleBtn = container.querySelector('#toggle-password');
      const passwordInput = container.querySelector('#auth-password');
      const eyeIcon = container.querySelector('#eye-icon');
      
      toggleBtn?.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        eyeIcon?.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
        if (window.lucide) window.lucide.createIcons({ nodes: [toggleBtn] });
      });

      // Switch between login and signup
      container.querySelector('#switch-auth-mode')?.addEventListener('click', () => {
        isSignup = !isSignup;
        render();
      });

      // Form submit
      container.querySelector('#auth-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (isLoading) return;

        const email = container.querySelector('#auth-email').value.trim();
        const password = container.querySelector('#auth-password').value;
        const name = container.querySelector('#auth-name')?.value?.trim() || '';

        if (!email || !password) {
          showMessage('Please fill in all fields.', 'error');
          return;
        }

        if (isSignup && password.length < 6) {
          showMessage('Password must be at least 6 characters.', 'error');
          return;
        }

        isLoading = true;
        updateSubmitButton();

        let result;
        if (isSignup) {
          result = await signupWithEmail(email, password, name);
        } else {
          result = await loginWithEmail(email, password);
        }

        isLoading = false;

        if (result.success) {
          // Update store with user data
          const user = result.user;
          store.data.user = {
            name: user.displayName || name || email.split('@')[0],
            email: user.email,
            avatar: (user.displayName || name || email)[0].toUpperCase(),
            uid: user.uid,
            photoURL: user.photoURL || null,
          };
          store.save();

          showMessage(isSignup ? 'Account created! 🎉' : 'Welcome back! 🎉', 'success');
          
          // Brief delay to show success message
          setTimeout(() => {
            onAuthSuccess(result.user);
          }, 800);
        } else {
          showMessage(result.error, 'error');
          updateSubmitButton();
        }
      });

      // Google sign in
      container.querySelector('#google-signin-btn')?.addEventListener('click', async () => {
        if (isLoading) return;
        isLoading = true;
        updateSubmitButton();

        const result = await loginWithGoogle();
        isLoading = false;

        if (result.success) {
          const user = result.user;
          store.data.user = {
            name: user.displayName || user.email.split('@')[0],
            email: user.email,
            avatar: (user.displayName || user.email)[0].toUpperCase(),
            uid: user.uid,
            photoURL: user.photoURL || null,
          };
          store.save();

          showMessage('Signed in with Google! 🎉', 'success');
          setTimeout(() => {
            onAuthSuccess(result.user);
          }, 800);
        } else {
          showMessage(result.error, 'error');
          updateSubmitButton();
        }
      });

      if (window.lucide) window.lucide.createIcons({ nodes: [container] });
    }, 50);
  }

  function showMessage(text, type) {
    const messageEl = container.querySelector('#auth-message');
    if (!messageEl) return;
    
    const iconName = type === 'error' ? 'alert-circle' : 'check-circle';
    messageEl.innerHTML = `
      <div class="auth-${type}" style="margin-bottom: var(--sp-4)">
        <i data-lucide="${iconName}" class="auth-error-icon" style="width:16px;height:16px"></i>
        <span>${text}</span>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons({ nodes: [messageEl] });
  }

  function updateSubmitButton() {
    const btn = container.querySelector('#auth-submit-btn');
    const googleBtn = container.querySelector('#google-signin-btn');
    if (btn) {
      btn.disabled = isLoading;
      btn.innerHTML = isLoading 
        ? '<span class="spinner"></span> Please wait...' 
        : (isSignup ? 'Create Account' : 'Sign In');
    }
    if (googleBtn) {
      googleBtn.disabled = isLoading;
    }
  }

  render();
  return container;
}
