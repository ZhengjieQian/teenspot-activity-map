// Main application file for TeenSpot
// This file coordinates all the different modules

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('TeenSpot initializing...');
    
    // Initialize all modules
    initAuth();
    initActivities();
    setupEventListeners();
    
    console.log('TeenSpot initialized successfully');
});

// Global function for Google Maps callback
window.initMap = function() {
    console.log('Google Maps callback triggered');
    initializeMap();
    
    // Initialize search after map is ready
    setTimeout(() => {
        if (typeof initSearch === 'function') {
            initSearch();
        }
    }, 1000);
};

// Error handling for Google Maps
window.gm_authFailure = function() {
    console.error('Google Maps authentication failed');
    showMapError();
};

// Setup all event listeners
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Search functionality is now handled by search.js module
    
    // Add spot button
    const addSpotBtn = document.getElementById('addSpotBtn');
    if (addSpotBtn) {
        addSpotBtn.addEventListener('click', toggleAddSpot);
        console.log('Add spot button listener added');
    }
    
    // Modal controls
    const closeModal = document.getElementById('closeModal');
    const closeInfoModal = document.getElementById('closeInfoModal');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const closeRegisterModal = document.getElementById('closeRegisterModal');
    
    if (closeModal) closeModal.addEventListener('click', hideActivityModal);
    if (closeInfoModal) closeInfoModal.addEventListener('click', hideInfoModal);
    if (closeLoginModal) closeLoginModal.addEventListener('click', hideLoginModal);
    if (closeRegisterModal) closeRegisterModal.addEventListener('click', hideRegisterModal);
    
    // Form submissions
    const activityForm = document.getElementById('activityForm');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (activityForm) activityForm.addEventListener('submit', handleActivitySubmit);
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
    
    // Auth buttons
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (loginBtn) loginBtn.addEventListener('click', showLoginModal);
    if (registerBtn) registerBtn.addEventListener('click', showRegisterModal);
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    
    // Auth switching
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');
    
    if (switchToRegister) switchToRegister.addEventListener('click', switchToRegister);
    if (switchToLogin) switchToLogin.addEventListener('click', switchToLogin);
    
    // Activity actions
    const joinActivity = document.getElementById('joinActivity');
    const shareActivity = document.getElementById('shareActivity');
    
    if (joinActivity) joinActivity.addEventListener('click', joinActivity);
    if (shareActivity) shareActivity.addEventListener('click', shareActivity);
    
    // Cancel buttons
    const cancelActivity = document.getElementById('cancelActivity');
    if (cancelActivity) cancelActivity.addEventListener('click', hideActivityModal);
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    });
    
    console.log('All event listeners set up');
}

// Make functions globally available
window.toggleAddSpot = toggleAddSpot;
window.showActivityModal = showActivityModal;
window.hideActivityModal = hideActivityModal;
window.showActivityInfo = showActivityInfo;
window.hideInfoModal = hideInfoModal;
window.joinActivity = joinActivity;
window.shareActivity = shareActivity;
