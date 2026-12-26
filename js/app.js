/**
 * Netflix Clone Main Application
 * Handles movie rows, banner, and UI interactions
 */

// Initialize the application
function initApp() {
    const loadingEl = document.getElementById('app-loading');
    if (loadingEl) loadingEl.classList.remove('hidden');

    // Simulate async loading for smooth transition
    setTimeout(() => {
        renderMovieRows();
        initNavbar();
        initBanner();
        initSearch();
        if (loadingEl) loadingEl.classList.add('hidden');
    }, 300);
}

// Render movie rows
function renderMovieRows() {
    const container = document.getElementById('movie-rows');
    if (!container) return;

    container.innerHTML = '';

    movieCategories.forEach(category => {
        const row = createMovieRow(category);
        container.appendChild(row);
    });
}

// Create a movie row
function createMovieRow(category) {
    const row = document.createElement('div');
    row.className = 'movie-row';
    row.innerHTML = `
        <h2 class="row-title">${category.title}</h2>
        <div class="row-container">
            <button class="row-arrow left" onclick="scrollRow(this, -1)"><i class="fas fa-chevron-left"></i></button>
            <div class="row-posters" id="row-${category.id}">
                ${category.movies.map(movie => createMovieCard(movie)).join('')}
            </div>
            <button class="row-arrow right" onclick="scrollRow(this, 1)"><i class="fas fa-chevron-right"></i></button>
        </div>
    `;
    return row;
}

// Create a movie card with error handling
function createMovieCard(movie) {
    return `
        <div class="movie-card" onclick="playMovie(${movie.id})" title="${movie.title}">
            <img src="${movie.poster}" alt="${movie.title}" loading="lazy"
                 onerror="this.src='https://via.placeholder.com/500x750/333/fff?text=${encodeURIComponent(movie.title)}'">
        </div>
    `;
}

// Scroll row left or right
function scrollRow(button, direction) {
    const container = button.parentElement.querySelector('.row-posters');
    const scrollAmount = container.clientWidth * 0.8;
    container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// Play movie - opens video modal
function playMovie(movieId) {
    const allMovies = movieCategories.flatMap(c => c.movies);
    const movie = allMovies.find(m => m.id === movieId);

    if (movie) {
        openVideoModal(movie.title);
    }
}

// Open video modal
function openVideoModal(title) {
    // Remove existing modal if any
    const existingModal = document.getElementById('video-modal');
    if (existingModal) existingModal.remove();

    const modal = document.createElement('div');
    modal.id = 'video-modal';
    modal.className = 'video-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeVideoModal()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeVideoModal()">
                <i class="fas fa-times"></i>
            </button>
            <div class="video-player">
                <div class="video-placeholder">
                    <i class="fas fa-play-circle"></i>
                    <h3>Now Playing: ${title}</h3>
                    <p>This is a demo. In a full app, the actual video would play here.</p>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Close on Escape key
    document.addEventListener('keydown', handleEscapeKey);
}

// Close video modal
function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    if (modal) {
        modal.remove();
        document.removeEventListener('keydown', handleEscapeKey);
    }
}

// Handle escape key
function handleEscapeKey(e) {
    if (e.key === 'Escape') closeVideoModal();
}

// Show movie info modal
function showMovieInfo(title) {
    const allMovies = movieCategories.flatMap(c => c.movies);
    const movie = allMovies.find(m => m.title === title) || { title: title, description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.' };

    // Remove existing modal if any
    const existingModal = document.getElementById('info-modal');
    if (existingModal) existingModal.remove();

    const modal = document.createElement('div');
    modal.id = 'info-modal';
    modal.className = 'video-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeInfoModal()"></div>
        <div class="modal-content" style="max-width: 600px;">
            <button class="modal-close" onclick="closeInfoModal()">
                <i class="fas fa-times"></i>
            </button>
            <div style="padding: 40px;">
                <h2 style="font-size: 28px; margin-bottom: 15px;">${escapeHtml(movie.title)}</h2>
                <p style="color: #ccc; line-height: 1.6; margin-bottom: 20px;">${escapeHtml(movie.description || 'No description available.')}</p>
                <div style="display: flex; gap: 10px;">
                    <button class="banner-btn play-btn" onclick="closeInfoModal(); openVideoModal('${escapeHtml(movie.title)}');">
                        <i class="fas fa-play"></i> Play
                    </button>
                    <button class="banner-btn info-btn" onclick="closeInfoModal()">
                        <i class="fas fa-plus"></i> My List
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Close on Escape key
    document.addEventListener('keydown', handleInfoEscape);
}

// Close info modal
function closeInfoModal() {
    const modal = document.getElementById('info-modal');
    if (modal) {
        modal.remove();
        document.removeEventListener('keydown', handleInfoEscape);
    }
}

// Handle escape key for info modal
function handleInfoEscape(e) {
    if (e.key === 'Escape') closeInfoModal();
}

// Initialize navbar scroll effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Initialize banner with featured movie data
function initBanner() {
    const banner = document.getElementById('banner');
    const bannerTitle = document.querySelector('.banner-title');
    const bannerDesc = document.querySelector('.banner-description');

    if (typeof featuredMovie !== 'undefined') {
        if (bannerTitle) bannerTitle.textContent = featuredMovie.title;
        if (bannerDesc) bannerDesc.textContent = featuredMovie.description;
        if (banner) {
            banner.style.background = `
                linear-gradient(to bottom, rgba(20, 20, 20, 0) 0%, rgba(20, 20, 20, 0.3) 50%, rgba(20, 20, 20, 1) 100%),
                url('${featuredMovie.backdrop}') center/cover
            `;
        }
    }
}

// Search functionality
let originalMovieRows = null;

function searchMovies(query) {
    const container = document.getElementById('movie-rows');
    if (!container) return;

    // Save original content on first search
    if (!originalMovieRows) {
        originalMovieRows = container.innerHTML;
    }

    if (!query || query.trim() === '') {
        if (originalMovieRows) {
            container.innerHTML = originalMovieRows;
        } else {
            renderMovieRows();
        }
        return;
    }

    const allMovies = movieCategories.flatMap(c => c.movies);
    const filtered = allMovies.filter(m =>
        m.title.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="movie-row">
                <h2 class="row-title">No results for "${escapeHtml(query)}"</h2>
                <p class="no-results-text">Try checking for typos or use different keywords.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="movie-row">
            <h2 class="row-title">Search Results (${filtered.length})</h2>
            <div class="row-posters">
                ${filtered.map(movie => createMovieCard(movie)).join('')}
            </div>
        </div>
    `;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize search functionality
function initSearch() {
    const searchIcon = document.querySelector('.fa-search');
    const navRight = document.querySelector('.nav-right');

    if (navRight && !document.getElementById('search-input')) {
        // Create search input
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <input type="text" id="search-input" placeholder="Titles, people, genres" class="search-input">
            <button id="search-close" class="search-close"><i class="fas fa-times"></i></button>
        `;
        navRight.insertBefore(searchContainer, searchIcon);

        const searchInput = document.getElementById('search-input');
        const searchClose = document.getElementById('search-close');

        // Toggle search on icon click
        searchIcon.addEventListener('click', () => {
            searchContainer.classList.toggle('active');
            if (searchContainer.classList.contains('active')) {
                searchInput.focus();
            }
        });

        // Close search
        searchClose.addEventListener('click', () => {
            searchContainer.classList.remove('active');
            searchInput.value = '';
            searchMovies('');
        });

        // Search on input
        let debounceTimer;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                searchMovies(e.target.value);
            }, 300);
        });

        // Search on Enter
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchMovies(e.target.value);
            }
        });
    }
}
