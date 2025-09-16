// Map functionality for TeenSpot
// Global variables for map
let map;
let geocoder;
let activityMarkers = [];

// Initialize Google Maps
function initializeMap() {
    try {
        // Create map centered on San Jose, CA
        const mapOptions = {
            zoom: 13,
            center: { lat: 37.3382, lng: -121.8863 },
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            styles: [
                {
                    featureType: "poi",
                    elementType: "labels",
                    stylers: [{ visibility: "off" }]
                },
                {
                    featureType: "transit",
                    elementType: "labels",
                    stylers: [{ visibility: "off" }]
                }
            ]
        };
        
        map = new google.maps.Map(document.getElementById('map'), mapOptions);
        
        // Initialize geocoder
        geocoder = new google.maps.Geocoder();
        
        // Add click event for adding spots
        map.addListener('click', function(event) {
            if (window.isAddingSpot) {
                showActivityModal({
                    lat: event.latLng.lat(),
                    lng: event.latLng.lng()
                });
            }
        });
        
        console.log('Map initialized successfully');
    } catch (error) {
        console.error('Error initializing map:', error);
        showMapError();
    }
}


// Add activity marker to map
function addActivityMarker(activity) {
    try {
        // Create custom marker icon
        const markerIcon = {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="18" fill="#ff6b6b" stroke="white" stroke-width="3"/>
                    <text x="20" y="26" text-anchor="middle" fill="white" font-family="Arial" font-size="16" font-weight="bold">📍</text>
                </svg>
            `),
            scaledSize: new google.maps.Size(40, 40),
            anchor: new google.maps.Point(20, 40)
        };
        
        const marker = new google.maps.Marker({
            position: activity.coordinates,
            map: map,
            icon: markerIcon,
            title: activity.name
        });
        
        // Create info window content
        const infoWindowContent = `
            <div style="font-family: 'Poppins', sans-serif; padding: 10px; min-width: 200px;">
                <div style="font-weight: 600; color: #333; margin-bottom: 8px; font-size: 16px;">${activity.name}</div>
                <div style="color: #666; font-size: 14px; margin-bottom: 5px;">🕒 ${formatDateTime(activity.time)}</div>
                <div style="color: #666; font-size: 14px; margin-bottom: 5px;">👥 ${activity.participants.length}/${activity.maxParticipants} participants</div>
                <div style="color: #666; font-size: 14px; margin-bottom: 10px;">📍 ${activity.coordinates.lat.toFixed(4)}, ${activity.coordinates.lng.toFixed(4)}</div>
                <button onclick="showActivityDetails('${activity.id}')" style="background: #667eea; color: white; border: none; padding: 8px 16px; border-radius: 20px; cursor: pointer; font-family: 'Poppins', sans-serif; font-size: 12px;">View Details</button>
            </div>
        `;
        
        const infoWindow = new google.maps.InfoWindow({
            content: infoWindowContent
        });
        
        // Add click event to show info window
        marker.addListener('click', function() {
            infoWindow.open(map, marker);
        });
        
        // Store reference
        activityMarkers.push({ marker, activity, infoWindow });
    } catch (error) {
        console.error('Error adding marker:', error);
    }
}

// Update activity markers
function updateActivityMarkers() {
    // Clear existing markers
    activityMarkers.forEach(({ marker, infoWindow }) => {
        marker.setMap(null);
        infoWindow.close();
    });
    activityMarkers = [];
    
    // Re-add all markers
    if (window.activities) {
        window.activities.forEach(activity => {
            addActivityMarker(activity);
        });
    }
}

// Show error message when Google Maps fails
function showMapError() {
    const mapContainer = document.getElementById('map');
    mapContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center; padding: 20px;">
            <i class="fas fa-map-marked-alt" style="font-size: 64px; margin-bottom: 20px; opacity: 0.7;"></i>
            <h2 style="margin-bottom: 15px; font-family: 'Poppins', sans-serif;">Map Loading Error</h2>
            <p style="margin-bottom: 20px; max-width: 400px; line-height: 1.6;">
                Google Maps couldn't load. This usually means you need to add your own API key.
            </p>
            <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px; margin-bottom: 20px; text-align: left; max-width: 500px;">
                <h3 style="margin-bottom: 10px;">To fix this:</h3>
                <ol style="text-align: left; line-height: 1.8;">
                    <li>Get a free API key from <a href="https://console.cloud.google.com/" target="_blank" style="color: #ffd700;">Google Cloud Console</a></li>
                    <li>Enable "Maps JavaScript API" and "Geocoding API"</li>
                    <li>Replace "YOUR_API_KEY" in index.html with your actual key</li>
                    <li>Refresh this page</li>
                </ol>
            </div>
            <button onclick="location.reload()" style="background: #ff6b6b; color: white; border: none; padding: 12px 24px; border-radius: 25px; cursor: pointer; font-family: 'Poppins', sans-serif; font-weight: 600;">
                Try Again
            </button>
        </div>
    `;
}

// Global function for info window button
window.showActivityDetails = function(activityId) {
    if (window.activities) {
        const activity = window.activities.find(a => a.id === activityId);
        if (activity) {
            showActivityInfo(activity);
        }
    }
};

