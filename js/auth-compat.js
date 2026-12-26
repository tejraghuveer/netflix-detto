// Authentication (Compat Version) - Fixed & Improved

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const appScreen = document.getElementById('app-screen');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');
const logoutBtn = document.getElementById('logout-btn');

// Toggle forms
if (showSignupLink) {
    showSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        clearErrors();
    });
}

if (showLoginLink) {
    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        signupForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
        clearErrors();
    });
}

// Form validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function showError(formId, message) {
    clearErrors();
    const form = document.getElementById(formId);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'auth-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #e50914; margin-top: 10px; font-size: 14px; text-align: center;';
    form.appendChild(errorDiv);
}

function clearErrors() {
    document.querySelectorAll('.auth-error').forEach(el => el.remove());
}

function showLoading(formId, isLoading) {
    const form = document.getElementById(formId);
    const btn = form.querySelector('.login-btn');
    if (btn) {
        btn.disabled = isLoading;
        btn.textContent = isLoading ? 'Please wait...' : (formId === 'login-form' ? 'Sign In' : 'Sign Up');
    }
}

// LOGIN
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearErrors();

        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;

        // Validation
        if (!email || !password) {
            showError('login-form', 'Please enter both email and password.');
            return;
        }

        if (!validateEmail(email)) {
            showError('login-form', 'Please enter a valid email address.');
            return;
        }

        showLoading('login-form', true);

        try {
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            const user = userCredential.user;

            localStorage.setItem('user', JSON.stringify({
                email: user.email,
                uid: user.uid
            }));

            showApp();
        } catch (error) {
            let errorMessage = 'An error occurred. Please try again.';
            switch (error.code) {
                case 'auth/user-not-found':
                    errorMessage = 'No account found with this email. Please sign up first.';
                    break;
                case 'auth/wrong-password':
                    errorMessage = 'Incorrect password. Please try again.';
                    break;
                case 'auth/invalid-credential':
                    errorMessage = 'Invalid email or password. Please try again.';
                    break;
                case 'auth/too-many-requests':
                    errorMessage = 'Too many failed attempts. Please try again later.';
                    break;
                case 'auth/invalid-email':
                    errorMessage = 'Please enter a valid email address.';
                    break;
            }
            showError('login-form', errorMessage);
        } finally {
            showLoading('login-form', false);
        }
    });
}

// SIGNUP
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearErrors();

        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value;

        // Validation
        if (!email || !password) {
            showError('signup-form', 'Please enter both email and password.');
            return;
        }

        if (!validateEmail(email)) {
            showError('signup-form', 'Please enter a valid email address.');
            return;
        }

        if (!validatePassword(password)) {
            showError('signup-form', 'Password must be at least 6 characters long.');
            return;
        }

        showLoading('signup-form', true);

        try {
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            const user = userCredential.user;

            localStorage.setItem('user', JSON.stringify({
                email: user.email,
                uid: user.uid
            }));

            showApp();
        } catch (error) {
            let errorMessage = 'An error occurred. Please try again.';
            switch (error.code) {
                case 'auth/email-already-in-use':
                    errorMessage = 'An account with this email already exists. Please sign in.';
                    break;
                case 'auth/invalid-email':
                    errorMessage = 'Please enter a valid email address.';
                    break;
                case 'auth/weak-password':
                    errorMessage = 'Password is too weak. Please use at least 6 characters.';
                    break;
            }
            showError('signup-form', errorMessage);
        } finally {
            showLoading('signup-form', false);
        }
    });
}

// LOGOUT
if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();

        try {
            await auth.signOut();
            localStorage.removeItem('user');
            showLogin();
        } catch (error) {
            console.error('Logout error:', error);
        }
    });
}

// Show app
function showApp() {
    if (loginScreen) loginScreen.classList.add('hidden');
    if (appScreen) appScreen.classList.remove('hidden');

    // Clear forms
    if (loginForm) loginForm.reset();
    if (signupForm) signupForm.reset();
    clearErrors();

    // Call initApp from app.js if it exists
    if (typeof initApp === 'function') {
        initApp();
    }
}

// Show login
function showLogin() {
    if (appScreen) appScreen.classList.add('hidden');
    if (loginScreen) loginScreen.classList.remove('hidden');

    // Clear forms
    if (loginForm) loginForm.reset();
    if (signupForm) signupForm.reset();
    clearErrors();
}

// Check auth state on load
document.addEventListener('DOMContentLoaded', () => {
    const user = localStorage.getItem('user');

    if (user) {
        showApp();
    } else {
        showLogin();
    }
});

// Listen to Firebase auth state
auth.onAuthStateChanged((user) => {
    if (user) {
        localStorage.setItem('user', JSON.stringify({
            email: user.email,
            uid: user.uid
        }));
        showApp();
    } else {
        localStorage.removeItem('user');
        showLogin();
    }
});
