# TeenSpot - Activity Map Website

A teen-friendly map application for discovering and creating local activities.

## Features

- 🗺️ **Interactive Google Maps** with custom styling
- 🔍 **City Search** - Search and navigate to any city
- ➕ **Add Activities** - Click on map to create new activities
- 👥 **Join Activities** - Participate in local events
- 🔐 **User Authentication** - Login/Register system
- 📱 **Responsive Design** - Works on mobile and desktop

## Setup Instructions

### 1. Get Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Geocoding API
   - Places API
4. Create credentials (API Key)
5. Restrict the API key to your domain (optional but recommended)

### 2. Configure the Application

1. Open `index.html`
2. Replace `YOUR_API_KEY` with your actual Google Maps API key:
   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_API_KEY&libraries=places"></script>
   ```

### 3. Run the Application

1. Open `index.html` in your web browser
2. The application will load with Google Maps
3. Start by registering/login to create activities

## How to Use

### Search for Cities
- Use the search bar at the top to find any city
- Press Enter or click Search button
- The map will center on the selected city

### Add Activities
1. Click the "Add Activity" button
2. Click anywhere on the map to place an activity
3. Fill out the activity form with details
4. The activity will appear as a marker on the map

### Join Activities
1. Click on any activity marker
2. View the activity details
3. Click "Join Activity" to participate

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Maps**: Google Maps JavaScript API
- **Storage**: Local Storage (client-side)
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Poppins)

## File Structure

```
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Notes

- All data is stored locally in the browser
- No server required for basic functionality
- Google Maps API key is required for full functionality
- Activities persist between browser sessions
