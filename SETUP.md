# Quick Setup Guide for TeenSpot

## The Error You're Seeing

The "This page didn't load Google Maps correctly" error occurs because the application needs a valid Google Maps API key.

## Quick Fix (5 minutes)

### Step 1: Get a Free Google Maps API Key

1. **Go to Google Cloud Console**: https://console.cloud.google.com/
2. **Sign in** with your Google account
3. **Create a new project** (or select existing one)
4. **Enable APIs**:
   - Go to "APIs & Services" > "Library"
   - Search for "Maps JavaScript API" and enable it
   - Search for "Geocoding API" and enable it
5. **Create API Key**:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the generated key

### Step 2: Add Your API Key

1. **Open `index.html`** in your code editor
2. **Find line 12** (looks like this):
   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places&callback=initMap" async defer></script>
   ```
3. **Replace `YOUR_API_KEY`** with your actual API key:
   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyC_your_actual_key_here&libraries=places&callback=initMap" async defer></script>
   ```
4. **Save the file** and refresh your browser

### Step 3: Test the Application

1. **Open `index.html`** in your browser
2. **You should see**:
   - A map centered on New York City
   - A search bar at the top
   - "Add Activity" button in the bottom right
3. **Try searching** for a city like "London" or "Tokyo"
4. **Try adding an activity** by clicking the "Add Activity" button

## Alternative: Use Without API Key

If you want to test the application without setting up Google Maps, I can modify it to use OpenStreetMap instead. Just let me know!

## Troubleshooting

- **Still getting errors?** Make sure you enabled both "Maps JavaScript API" and "Geocoding API"
- **API key not working?** Check that you copied the entire key without extra spaces
- **Billing required?** Google Maps has a free tier with $200 monthly credit - you won't be charged for normal usage

## Need Help?

The application will show a helpful error message with step-by-step instructions if Google Maps fails to load.
