// ==================== CONFIG ====================
const API_BASE = 'https://apis.davidcyril.name.ng';

const currentUser = JSON.parse(localStorage.getItem('xinverse_user')) || null;

// ==================== UTILITY FUNCTIONS ====================
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification show ${type}`;
    setTimeout(() => notification.classList.remove('show'), 3000);
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('xinverse_theme') || 'dark';
if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
}

themeToggle.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('xinverse_theme', isLight ? 'light' : 'dark');
    themeToggle.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// Set initial icon
if (savedTheme === 'light') {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

// ==================== NAVIGATION ====================
const navLinks = document.querySelectorAll('.nav-link:not(.theme-toggle):not(.user-menu)');
const sections = document.querySelectorAll('.section');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionName = link.dataset.section;
        
        // Remove active from all links and sections
        navLinks.forEach(l => l.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));
        
        // Add active to clicked link and corresponding section
        link.classList.add('active');
        document.getElementById(`${sectionName}-section`).classList.add('active');
        
        // Close mobile menu
        navMenu.classList.remove('active');
    });
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// ==================== USER AUTHENTICATION ====================
const userMenu = document.getElementById('userMenu');
const userDropdown = document.getElementById('userDropdown');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const userInfo = document.getElementById('userInfo');
const authModal = document.getElementById('authModal');
const authForm = document.getElementById('authForm');
const authToggleBtns = document.querySelectorAll('.auth-toggle-btn');

userMenu.addEventListener('click', (e) => {
    e.preventDefault();
    userDropdown.classList.toggle('active');
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-menu') && !e.target.closest('.user-dropdown')) {
        userDropdown.classList.remove('active');
    }
});

loginBtn.addEventListener('click', () => {
    openModal('authModal');
    userDropdown.classList.remove('active');
});

// Auth mode toggle
authToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        authToggleBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const usernameGroup = document.getElementById('usernameGroup');
        const submitBtn = document.querySelector('.auth-submit-btn');
        
        if (mode === 'register') {
            usernameGroup.style.display = 'flex';
            submitBtn.textContent = 'Register';
        } else {
            usernameGroup.style.display = 'none';
            submitBtn.textContent = 'Login';
        }
    });
});

// Auth form submission
authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const mode = document.querySelector('.auth-toggle-btn.active').dataset.mode;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const username = document.getElementById('username').value || 'User';
    
    const user = { email, username, watchlist: [], history: [] };
    localStorage.setItem('xinverse_user', JSON.stringify(user));
    
    updateUserUI();
    closeModal('authModal');
    authForm.reset();
    showNotification(`${mode === 'register' ? 'Registration' : 'Login'} successful!`, 'success');
});

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('xinverse_user');
    updateUserUI();
    userDropdown.classList.remove('active');
    showNotification('Logged out successfully', 'success');
});

function updateUserUI() {
    const user = JSON.parse(localStorage.getItem('xinverse_user'));
    if (user) {
        userInfo.innerHTML = `<p>Welcome, <strong>${user.username}</strong></p><p style="font-size: 0.85rem; margin-top: 0.25rem;">${user.email}</p>`;
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'block';
    } else {
        userInfo.innerHTML = '<p>Not Logged In</p>';
        loginBtn.style.display = 'block';
        logoutBtn.style.display = 'none';
    }
}

// Initialize user UI
updateUserUI();

// ==================== MODAL CLOSE HANDLERS ====================
document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        closeBtn.closest('.modal').classList.remove('active');
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// ==================== ANIME SECTION ====================
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const animeGrid = document.getElementById('animeGrid');
const genreFilter = document.getElementById('genreFilter');
const yearFilter = document.getElementById('yearFilter');
const ratingFilter = document.getElementById('ratingFilter');
const movieModal = document.getElementById('movieModal');
const playerModal = document.getElementById('playerModal');
const downloadModal = document.getElementById('downloadModal');

let currentSearchQuery = '';
let allMovies = [];

// Fetch latest anime
async function fetchLatestAnime() {
    try {
        animeGrid.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner"></i> Loading...</div>';
        
        // Fetch from both sources
        const [fzResponse, nkiriResponse] = await Promise.all([
            fetch(`${API_BASE}/endpoints/movies/?url=fzmovies-latest`),
            fetch(`${API_BASE}/endpoints/movies/?url=nkiri-latest`)
        ]);
        
        const fzData = await fzResponse.json();
        const nkiriData = await nkiriResponse.json();
        
        allMovies = [
            ...(fzData.result || []),
            ...(nkiriData.result || [])
        ];
        
        displayAnime(allMovies.slice(0, 20));
    } catch (error) {
        console.error('Error fetching anime:', error);
        animeGrid.innerHTML = '<p class="empty-message">Failed to load anime. Please try again.</p>';
        showNotification('Error loading anime', 'error');
    }
}

// Search anime
async function searchAnime() {
    const query = searchInput.value.trim();
    if (!query) {
        showNotification('Please enter a search query', 'info');
        return;
    }
    
    try {
        animeGrid.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner"></i> Searching...</div>';
        
        // Search from multiple sources
        const [fzResponse, nkiriResponse, movieResponse] = await Promise.all([
            fetch(`${API_BASE}/endpoints/movies/?url=fzmovies-search&query=${encodeURIComponent(query)}`),
            fetch(`${API_BASE}/endpoints/movies/?url=nkiri-search&query=${encodeURIComponent(query)}`),
            fetch(`${API_BASE}/endpoints/movies/?url=movie-search&query=${encodeURIComponent(query)}`)
        ]);
        
        const [fzData, nkiriData, movieData] = await Promise.all([
            fzResponse.json(),
            nkiriResponse.json(),
            movieResponse.json()
        ]);
        
        allMovies = [
            ...(fzData.result || []),
            ...(nkiriData.result || []),
            ...(movieData.result || [])
        ];
        
        if (allMovies.length === 0) {
            animeGrid.innerHTML = '<p class="empty-message">No results found. Try a different search.</p>';
        } else {
            displayAnime(allMovies);
            showNotification(`Found ${allMovies.length} results`, 'success');
        }
    } catch (error) {
        console.error('Error searching anime:', error);
        animeGrid.innerHTML = '<p class="empty-message">Search failed. Please try again.</p>';
        showNotification('Error searching anime', 'error');
    }
}

function displayAnime(movies) {
    animeGrid.innerHTML = '';
    
    if (movies.length === 0) {
        animeGrid.innerHTML = '<p class="empty-message">No anime found.</p>';
        return;
    }
    
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'anime-card';
        card.innerHTML = `
            <img src="${movie.image || 'https://via.placeholder.com/150x200?text=No+Image'}" alt="${movie.title}" class="anime-poster" onerror="this.src='https://via.placeholder.com/150x200?text=No+Image'">
            <div class="anime-content">
                <p class="anime-title" title="${movie.title}">${movie.title}</p>
                <p class="anime-rating"><i class="fas fa-star"></i> ${movie.imdbScore || 'N/A'}</p>
                <p class="anime-year">${movie.releaseYear || 'N/A'}</p>
            </div>
            <div class="anime-overlay">
                <div class="anime-overlay-content">
                    <button class="view-details-btn">View Details</button>
                </div>
            </div>
        `;
        
        card.querySelector('.view-details-btn').addEventListener('click', () => {
            openMovieDetails(movie);
        });
        
        animeGrid.appendChild(card);
    });
}

function openMovieDetails(movie) {
    document.getElementById('modalMovieTitle').textContent = movie.title;
    document.getElementById('modalMoviePoster').src = movie.image || 'https://via.placeholder.com/200x300?text=No+Image';
    document.getElementById('modalMovieRating').textContent = movie.imdbScore || 'N/A';
    document.getElementById('modalMovieYear').textContent = `Year: ${movie.releaseYear || 'Unknown'}`;
    document.getElementById('modalMovieSynopsis').textContent = movie.synopsis || movie.description || 'No synopsis available';
    
    // Display sources
    const sourcesContainer = document.getElementById('movieSources');
    sourcesContainer.innerHTML = '';
    
    if (movie.sources && Array.isArray(movie.sources)) {
        movie.sources.forEach(source => {
            const sourceCard = document.createElement('div');
            sourceCard.className = 'source-card';
            sourceCard.innerHTML = `
                <div class="source-name">${source.name || 'Unknown Source'}</div>
                <div class="source-qualities">
                    ${source.qualities ? source.qualities.map(q => 
                        `<button class="quality-btn" data-url="${source.url || '#'}" data-quality="${q}">${q}</button>`
                    ).join('') : '<button class="quality-btn" data-url="${source.url || '#'}">Play</button>'}
                </div>
            `;
            sourcesContainer.appendChild(sourceCard);
        });
    }
    
    // Store current movie for later use
    window.currentMovie = movie;
    
    openModal('movieModal');
}

// Movie actions
document.getElementById('streamBtn').addEventListener('click', async () => {
    if (!window.currentMovie) return;
    
    const movie = window.currentMovie;
    const videoPlayer = document.getElementById('videoPlayer');
    
    // Try to get first available source
    let videoUrl = null;
    if (movie.sources && movie.sources.length > 0) {
        videoUrl = movie.sources[0].url;
    } else if (movie.url) {
        videoUrl = movie.url;
    }
    
    if (videoUrl) {
        videoPlayer.src = videoUrl;
        closeModal('movieModal');
        openModal('playerModal');
        
        // Fetch subtitles
        await fetchSubtitles(movie.title);
        
        // Add to history
        addToHistory(movie);
    } else {
        showNotification('Stream URL not available', 'error');
    }
});

document.getElementById('downloadBtn').addEventListener('click', async () => {
    if (!window.currentMovie) return;
    
    closeModal('movieModal');
    openModal('downloadModal');
    
    const movie = window.currentMovie;
    await fetchDownloadOptions(movie);
});

document.getElementById('watchlistBtn').addEventListener('click', () => {
    const user = JSON.parse(localStorage.getItem('xinverse_user'));
    if (!user) {
        showNotification('Please login to add to watchlist', 'info');
        return;
    }
    
    const movie = window.currentMovie;
    if (!user.watchlist) user.watchlist = [];
    
    const exists = user.watchlist.some(m => m.title === movie.title);
    if (!exists) {
        user.watchlist.push(movie);
        localStorage.setItem('xinverse_user', JSON.stringify(user));
        showNotification('Added to watchlist!', 'success');
    } else {
        showNotification('Already in watchlist', 'info');
    }
});

// Search event listeners
searchBtn.addEventListener('click', searchAnime);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchAnime();
});

// Filter anime
function applyFilters() {
    let filtered = allMovies;
    
    const genre = genreFilter.value;
    const year = yearFilter.value;
    const rating = ratingFilter.value;
    
    if (genre) {
        filtered = filtered.filter(m => 
            m.genre && m.genre.toLowerCase().includes(genre.toLowerCase())
        );
    }
    
    if (year) {
        filtered = filtered.filter(m => m.releaseYear === parseInt(year));
    }
    
    if (rating) {
        filtered = filtered.filter(m => {
            const score = parseFloat(m.imdbScore || 0);
            return score >= parseFloat(rating);
        });
    }
    
    displayAnime(filtered);
}

genreFilter.addEventListener('change', applyFilters);
yearFilter.addEventListener('change', applyFilters);
ratingFilter.addEventListener('change', applyFilters);

// ==================== SUBTITLE FUNCTIONS ====================
async function fetchSubtitles(movieTitle) {
    try {
        const response = await fetch(`${API_BASE}/endpoints/movies/?url=subdl-info&query=${encodeURIComponent(movieTitle)}`);
        const data = await response.json();
        
        if (data.result && data.result.length > 0) {
            populateSubtitles(data.result);
        }
    } catch (error) {
        console.error('Error fetching subtitles:', error);
    }
}

function populateSubtitles(subtitles) {
    const subtitleSelect = document.getElementById('subtitleSelect');
    subtitleSelect.innerHTML = '<option value="">None</option>';
    
    subtitles.forEach((sub, index) => {
        const option = document.createElement('option');
        option.value = sub.downloadLink || sub.url || index;
        option.textContent = `${sub.language || 'Unknown'} (${sub.format || 'srt'})`;
        subtitleSelect.appendChild(option);
    });
    
    subtitleSelect.addEventListener('change', async (e) => {
        if (e.target.value) {
            await loadSubtitle(e.target.value);
        }
    });
}

async function loadSubtitle(subtitleUrl) {
    try {
        const response = await fetch(`${API_BASE}/endpoints/movies/?url=subdl-download&query=${encodeURIComponent(subtitleUrl)}`);
        const data = await response.json();
        
        if (data.result && data.result.content) {
            const subtitleTrack = document.getElementById('subtitleTrack');
            const blob = new Blob([data.result.content], { type: 'text/vtt' });
            const url = URL.createObjectURL(blob);
            subtitleTrack.src = url;
        }
    } catch (error) {
        console.error('Error loading subtitle:', error);
        showNotification('Error loading subtitle', 'error');
    }
}

// ==================== DOWNLOAD FUNCTIONS ====================
async function fetchDownloadOptions(movie) {
    try {
        const downloadOptionsContainer = document.getElementById('downloadOptions');
        downloadOptionsContainer.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner"></i> Loading options...</div>';
        
        const [fzResponse, nkiriResponse, movieResponse] = await Promise.all([
            fetch(`${API_BASE}/endpoints/movies/?url=fzmovies-download&query=${encodeURIComponent(movie.title)}`),
            fetch(`${API_BASE}/endpoints/movies/?url=nkiri-download&query=${encodeURIComponent(movie.title)}`),
            fetch(`${API_BASE}/endpoints/movies/?url=movie-download&query=${encodeURIComponent(movie.title)}`)
        ]);
        
        const [fzData, nkiriData, movieData] = await Promise.all([
            fzResponse.json(),
            nkiriResponse.json(),
            movieResponse.json()
        ]);
        
        const downloadOptions = [
            ...(fzData.result || []),
            ...(nkiriData.result || []),
            ...(movieData.result || [])
        ];
        
        displayDownloadOptions(downloadOptions, movie);
    } catch (error) {
        console.error('Error fetching download options:', error);
        document.getElementById('downloadOptions').innerHTML = '<p class="empty-message">Failed to load download options.</p>';
        showNotification('Error loading download options', 'error');
    }
}

function displayDownloadOptions(options, movie) {
    const container = document.getElementById('downloadOptions');
    container.innerHTML = '';
    
    if (options.length === 0) {
        container.innerHTML = '<p class="empty-message">No download options available.</p>';
        return;
    }
    
    options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'download-option';
        
        const qualities = ['720p', '1080p', '4K'];
        const qualityBadges = qualities.map(q => 
            `<span class="quality-badge">${q}</span>`
        ).join('');
        
        optionDiv.innerHTML = `
            <div class="option-header">
                <span class="option-source">${option.source || 'Source ' + (index + 1)}</span>
            </div>
            <div class="option-quality">
                ${qualityBadges}
            </div>
            <button class="download-btn" data-url="${option.downloadLink || option.url || '#'}">
                <i class="fas fa-download"></i> Download
            </button>
        `;
        
        optionDiv.querySelector('.download-btn').addEventListener('click', async (e) => {
            e.preventDefault();
            const url = e.target.closest('button').dataset.url;
            if (url && url !== '#') {
                // Open in new tab for download
                window.open(url, '_blank');
                
                // Also download subtitles
                await downloadWithSubtitles(movie);
                showNotification('Download started!', 'success');
            } else {
                showNotification('Download link not available', 'error');
            }
        });
        
        container.appendChild(optionDiv);
    });
}

async function downloadWithSubtitles(movie) {
    try {
        const response = await fetch(`${API_BASE}/endpoints/movies/?url=subdl-info&query=${encodeURIComponent(movie.title)}`);
        const data = await response.json();
        
        if (data.result && data.result.length > 0) {
            const firstSub = data.result[0];
            const subResponse = await fetch(`${API_BASE}/endpoints/movies/?url=subdl-download&query=${encodeURIComponent(firstSub.downloadLink || firstSub.url)}`);
            const subData = await subResponse.json();
            
            if (subData.result && subData.result.content) {
                const blob = new Blob([subData.result.content], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${movie.title}.srt`;
                a.click();
            }
        }
    } catch (error) {
        console.error('Error downloading subtitles:', error);
    }
}

// ==================== HISTORY FUNCTIONS ====================
function addToHistory(movie) {
    const user = JSON.parse(localStorage.getItem('xinverse_user'));
    if (!user) return;
    
    if (!user.history) user.history = [];
    
    // Remove if already exists
    user.history = user.history.filter(m => m.title !== movie.title);
    
    // Add to beginning
    user.history.unshift({
        ...movie,
        watchedAt: new Date().toISOString()
    });
    
    // Keep only last 20
    user.history = user.history.slice(0, 20);
    
    localStorage.setItem('xinverse_user', JSON.stringify(user));
}

// ==================== WATCHLIST SECTION ====================
function displayWatchlist() {
    const user = JSON.parse(localStorage.getItem('xinverse_user'));
    const watchlistContainer = document.getElementById('watchlistContainer');
    
    if (!user || !user.watchlist || user.watchlist.length === 0) {
        watchlistContainer.innerHTML = '<p class="empty-message">Your watchlist is empty. Add anime to get started!</p>';
        return;
    }
    
    watchlistContainer.innerHTML = '';
    user.watchlist.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'anime-card';
        card.innerHTML = `
            <img src="${movie.image || 'https://via.placeholder.com/150x200?text=No+Image'}" alt="${movie.title}" class="anime-poster" onerror="this.src='https://via.placeholder.com/150x200?text=No+Image'">
            <div class="anime-content">
                <p class="anime-title" title="${movie.title}">${movie.title}</p>
                <p class="anime-rating"><i class="fas fa-star"></i> ${movie.imdbScore || 'N/A'}</p>
            </div>
            <div class="anime-overlay">
                <div class="anime-overlay-content">
                    <button class="view-details-btn">Watch</button>
                    <button class="remove-btn" style="background: #e74c3c;">Remove</button>
                </div>
            </div>
        `;
        
        card.querySelector('.view-details-btn').addEventListener('click', () => {
            openMovieDetails(movie);
        });
        
        card.querySelector('.remove-btn').addEventListener('click', () => {
            user.watchlist = user.watchlist.filter(m => m.title !== movie.title);
            localStorage.setItem('xinverse_user', JSON.stringify(user));
            displayWatchlist();
            showNotification('Removed from watchlist', 'success');
        });
        
        watchlistContainer.appendChild(card);
    });
}

// ==================== SPORTS SECTION ====================
const sportsTabs = document.querySelectorAll('.sports-tab');
const sportsContents = document.querySelectorAll('.sports-content');

sportsTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.dataset.tab;
        
        sportsTabs.forEach(t => t.classList.remove('active'));
        sportsContents.forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(`${tabName}-content`).classList.add('active');
        
        if (tabName === 'highlights') {
            fetchHighlights();
        } else if (tabName === 'standings') {
            fetchStandings();
        }
    });
});

// Fetch sports highlights
async function fetchHighlights() {
    try {
        const container = document.getElementById('highlightsGrid');
        container.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner"></i> Loading highlights...</div>';
        
        const response = await fetch(`${API_BASE}/endpoints/sports/?url=sports-highlights`);
        const data = await response.json();
        
        const highlights = data.result || [];
        
        container.innerHTML = '';
        if (highlights.length === 0) {
            container.innerHTML = '<p class="empty-message">No highlights available.</p>';
            return;
        }
        
        highlights.forEach(highlight => {
            const card = document.createElement('div');
            card.className = 'highlight-card';
            card.innerHTML = `
                <img src="${highlight.thumbnail || highlight.image || 'https://via.placeholder.com/300x200?text=No+Image'}" alt="${highlight.title}" class="highlight-thumbnail" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
                <div class="highlight-info">
                    <h3 class="highlight-title">${highlight.title}</h3>
                    <p class="highlight-meta">
                        <i class="fas fa-calendar"></i> ${highlight.date ? formatDate(highlight.date) : 'Recent'}
                    </p>
                    <p class="highlight-description">${highlight.description || 'Watch the latest football highlights'}</p>
                    <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                        <i class="fas fa-play"></i> Watch Now
                    </button>
                </div>
            `;
            
            card.querySelector('.btn').addEventListener('click', () => {
                if (highlight.videoUrl || highlight.url) {
                    const videoPlayer = document.getElementById('videoPlayer');
                    videoPlayer.src = highlight.videoUrl || highlight.url;
                    openModal('playerModal');
                } else {
                    showNotification('Video URL not available', 'error');
                }
            });
            
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error fetching highlights:', error);
        document.getElementById('highlightsGrid').innerHTML = '<p class="empty-message">Failed to load highlights.</p>';
    }
}

// Fetch soccer standings
async function fetchStandings() {
    try {
        const container = document.getElementById('standingsContainer');
        container.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner"></i> Loading standings...</div>';
        
        const response = await fetch(`${API_BASE}/endpoints/sports/?url=soccer-standings`);
        const data = await response.json();
        
        const standings = data.result || [];
        
        container.innerHTML = '';
        if (standings.length === 0) {
            container.innerHTML = '<p class="empty-message">No standings available.</p>';
            return;
        }
        
        standings.forEach((league, index) => {
            const leagueDiv = document.createElement('div');
            leagueDiv.className = 'standing-league';
            
            const leagueName = league.league || league.name || `League ${index + 1}`;
            let tableHTML = `<h3>${leagueName}</h3><table class="standing-table"><thead><tr>
                <th style="width: 10%;">Pos</th>
                <th style="width: 40%;">Team</th>
                <th style="text-align: center;">P</th>
                <th style="text-align: center;">W</th>
                <th style="text-align: center;">D</th>
                <th style="text-align: center;">L</th>
                <th style="text-align: center;">GF</th>
                <th style="text-align: center;">GA</th>
                <th style="text-align: center;">GD</th>
                <th style="text-align: center;">Pts</th>
            </tr></thead><tbody>`;
            
            if (league.standings && Array.isArray(league.standings)) {
                league.standings.forEach(team => {
                    tableHTML += `<tr>
                        <td class="stat-center">${team.position || '-'}</td>
                        <td><div class="team-name">
                            ${team.logo ? `<img src="${team.logo}" alt="${team.name}" class="team-logo" onerror="this.style.display='none'">` : ''}
                            <span>${team.name || team.teamName}</span>
                        </div></td>
                        <td class="stat-center">${team.played || team.P || '-'}</td>
                        <td class="stat-center">${team.wins || team.W || '-'}</td>
                        <td class="stat-center">${team.draws || team.D || '-'}</td>
                        <td class="stat-center">${team.losses || team.L || '-'}</td>
                        <td class="stat-center">${team.goalsFor || team.GF || '-'}</td>
                        <td class="stat-center">${team.goalsAgainst || team.GA || '-'}</td>
                        <td class="stat-center">${team.goalDifference || team.GD || '-'}</td>
                        <td class="stat-center"><strong>${team.points || team.Pts || '-'}</strong></td>
                    </tr>`;
                });
            } else if (league.teams && Array.isArray(league.teams)) {
                league.teams.forEach((team, pos) => {
                    tableHTML += `<tr>
                        <td class="stat-center">${pos + 1}</td>
                        <td><div class="team-name">
                            ${team.logo ? `<img src="${team.logo}" alt="${team.name}" class="team-logo" onerror="this.style.display='none'">` : ''}
                            <span>${team.name}</span>
                        </div></td>
                        <td class="stat-center">${team.played || '-'}</td>
                        <td class="stat-center">${team.wins || '-'}</td>
                        <td class="stat-center">${team.draws || '-'}</td>
                        <td class="stat-center">${team.losses || '-'}</td>
                        <td class="stat-center">${team.goalsFor || '-'}</td>
                        <td class="stat-center">${team.goalsAgainst || '-'}</td>
                        <td class="stat-center">${(team.goalsFor || 0) - (team.goalsAgainst || 0)}</td>
                        <td class="stat-center"><strong>${team.points || '-'}</strong></td>
                    </tr>`;
                });
            }
            
            tableHTML += '</tbody></table>';
            leagueDiv.innerHTML = tableHTML;
            container.appendChild(leagueDiv);
        });
    } catch (error) {
        console.error('Error fetching standings:', error);
        document.getElementById('standingsContainer').innerHTML = '<p class="empty-message">Failed to load standings.</p>';
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    // Load initial anime
    fetchLatestAnime();
    
    // Load watchlist when watchlist section is viewed
    const watchlistLink = document.querySelector('[data-section="watchlist"]');
    if (watchlistLink) {
        watchlistLink.addEventListener('click', displayWatchlist);
    }
});
