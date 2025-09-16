// Activities functionality for TeenSpot
let activities = [];
let isAddingSpot = false;

// Initialize activities
function initActivities() {
    loadActivities();
}

// Toggle add spot mode
function toggleAddSpot() {
    isAddingSpot = !isAddingSpot;
    const btn = document.getElementById('addSpotBtn');
    
    if (isAddingSpot) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-times"></i><span>Cancel</span>';
        if (window.map) {
            window.map.getContainer().style.cursor = 'crosshair';
        }
    } else {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-plus"></i><span>Add Activity</span>';
        if (window.map) {
            window.map.getContainer().style.cursor = '';
        }
    }
}

// Show activity modal
function showActivityModal(latlng) {
    if (!getCurrentUser()) {
        alert('Please login to add activities');
        toggleAddSpot();
        return;
    }
    
    // Store the coordinates for later use
    window.tempCoordinates = latlng;
    
    // Reset form
    const form = document.getElementById('activityForm');
    if (form) {
        form.reset();
    }
    
    // Show modal
    const modal = document.getElementById('activityModal');
    if (modal) {
        modal.classList.add('show');
    }
    toggleAddSpot();
}

// Hide activity modal
function hideActivityModal() {
    const modal = document.getElementById('activityModal');
    if (modal) {
        modal.classList.remove('show');
    }
    window.tempCoordinates = null;
}

// Handle activity form submission
function handleActivitySubmit(e) {
    e.preventDefault();
    
    const activity = {
        id: Date.now().toString(),
        name: document.getElementById('activityName').value,
        description: document.getElementById('activityDescription').value,
        time: document.getElementById('activityTime').value,
        image: document.getElementById('activityImage').value || 'https://via.placeholder.com/300x200/667eea/ffffff?text=Activity',
        maxParticipants: parseInt(document.getElementById('maxParticipants').value),
        participants: [],
        coordinates: window.tempCoordinates,
        createdBy: getCurrentUser().id,
        createdAt: new Date().toISOString()
    };
    
    // Add to activities array
    activities.push(activity);
    updateGlobalActivities();
    
    // Add marker to map
    if (window.addActivityMarker) {
        addActivityMarker(activity);
    }
    
    // Save to localStorage
    saveActivities();
    
    // Hide modal
    hideActivityModal();
    
    // Show success message
    showNotification('Activity created successfully!', 'success');
}

// Show activity information modal
function showActivityInfo(activity) {
    document.getElementById('infoTitle').textContent = activity.name;
    document.getElementById('infoImage').src = activity.image;
    document.getElementById('infoTime').textContent = formatDateTime(activity.time);
    document.getElementById('infoLocation').textContent = `${activity.coordinates.lat.toFixed(4)}, ${activity.coordinates.lng.toFixed(4)}`;
    document.getElementById('infoParticipants').textContent = `${activity.participants.length}/${activity.maxParticipants} participants`;
    document.getElementById('infoDescription').textContent = activity.description;
    
    // Store current activity for actions
    window.currentActivity = activity;
    
    const modal = document.getElementById('infoModal');
    if (modal) {
        modal.classList.add('show');
    }
}

// Hide activity info modal
function hideInfoModal() {
    const modal = document.getElementById('infoModal');
    if (modal) {
        modal.classList.remove('show');
    }
    window.currentActivity = null;
}

// Join activity
function joinActivity() {
    if (!getCurrentUser()) {
        alert('Please login to join activities');
        return;
    }
    
    const activity = window.currentActivity;
    if (activity.participants.length >= activity.maxParticipants) {
        alert('This activity is full!');
        return;
    }
    
    if (activity.participants.includes(getCurrentUser().id)) {
        alert('You are already part of this activity!');
        return;
    }
    
    activity.participants.push(getCurrentUser().id);
    saveActivities();
    if (window.updateActivityMarkers) {
        updateActivityMarkers();
    }
    hideInfoModal();
    showNotification('Successfully joined the activity!', 'success');
}

// Share activity
function shareActivity() {
    const activity = window.currentActivity;
    const shareText = `Check out this activity: ${activity.name} at ${formatDateTime(activity.time)}!`;
    
    if (navigator.share) {
        navigator.share({
            title: activity.name,
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback to clipboard
        navigator.clipboard.writeText(shareText + ' ' + window.location.href);
        showNotification('Activity link copied to clipboard!', 'success');
    }
}

// Data persistence
function saveActivities() {
    localStorage.setItem('activities', JSON.stringify(activities));
}

function loadActivities() {
    const saved = localStorage.getItem('activities');
    if (saved) {
        activities = JSON.parse(saved);
        updateGlobalActivities();
        activities.forEach(activity => {
            if (window.addActivityMarker) {
                addActivityMarker(activity);
            }
        });
    }
}

// Get all activities
function getActivities() {
    return activities;
}

// Set activities (for external use)
function setActivities(newActivities) {
    activities = newActivities;
}

// Make activities available globally
window.activities = activities;

// Update the global activities reference when activities change
function updateGlobalActivities() {
    window.activities = activities;
}
