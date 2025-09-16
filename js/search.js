// Search functionality for TeenSpot
// This module handles all search-related features including autocomplete

let searchTimeout;
let currentSuggestions = [];
let selectedSuggestionIndex = -1;

// Initialize search functionality
function initSearch() {
    console.log('Initializing search functionality...');
    setupSearchEventListeners();
    initSearchAutocomplete();
}

// Setup search event listeners
function setupSearchEventListeners() {
    const searchBtn = document.getElementById('searchBtn');
    const citySearch = document.getElementById('citySearch');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const query = document.getElementById('citySearch').value.trim();
            if (query) {
                if (typeof searchForLocation === 'function') {
                    searchForLocation(query);
                } else {
                    searchCity();
                }
            }
        });
        console.log('Search button listener added');
    }
    
    if (citySearch) {
        citySearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = e.target.value.trim();
                if (query) {
                    if (typeof searchForLocation === 'function') {
                        searchForLocation(query);
                    } else {
                        searchCity();
                    }
                }
            }
        });
        console.log('Search input listener added');
    }
}

// Search for city (basic search)
function searchCity() {
    const cityName = document.getElementById('citySearch').value.trim();
    if (!cityName) {
        showNotification('Please enter a city name', 'error');
        return;
    }
    
    if (!window.geocoder) {
        showNotification('Map not ready yet. Please wait a moment.', 'error');
        return;
    }
    
    // Hide suggestions when searching
    hideSuggestions();
    
    // Try different search formats
    const searchQueries = [
        cityName,
        `${cityName}, CA, USA`,
        `${cityName}, California, USA`,
        `${cityName}, United States`
    ];
    
    let searchIndex = 0;
    
    function trySearch() {
        if (searchIndex >= searchQueries.length) {
            showNotification(`Could not find "${cityName}". Try: "San Jose, CA" or "San Jose, California"`, 'error');
            return;
        }
        
        const query = searchQueries[searchIndex];
        console.log(`Searching for: ${query}`);
        
        window.geocoder.geocode({ address: query }, function(results, status) {
            if (status === 'OK' && results[0]) {
                const location = results[0].geometry.location;
                if (window.map) {
                    window.map.setCenter(location);
                    window.map.setZoom(13);
                }
                showNotification(`Found ${cityName}!`, 'success');
                console.log(`Found location: ${results[0].formatted_address}`);
            } else {
                searchIndex++;
                trySearch();
            }
        });
    }
    
    trySearch();
}

// Direct search for a location (used when selecting from suggestions)
function searchForLocation(locationName) {
    console.log('Searching for location:', locationName);
    
    if (!window.geocoder) {
        showNotification('Map not ready yet. Please wait a moment.', 'error');
        return;
    }
    
    // Hide suggestions when searching
    hideSuggestions();
    
    // Try different search formats
    const searchQueries = [
        locationName,
        locationName.replace(', USA', ''),
        locationName.replace(', United States', ''),
        locationName.split(',')[0] + ', ' + locationName.split(',')[1], // e.g., "New York, NY"
        locationName.split(',')[0] // Just the city name, e.g., "New York"
    ];
    
    let searchIndex = 0;
    
    function tryLocationSearch() {
        if (searchIndex >= searchQueries.length) {
            showNotification(`Could not find "${locationName}"`, 'error');
            return;
        }
        
        const query = searchQueries[searchIndex];
        console.log(`Trying search query: ${query}`);
        
        window.geocoder.geocode({ address: query }, function(results, status) {
            console.log(`Geocoder response for "${query}":`, status, results);
            if (status === 'OK' && results[0]) {
                const location = results[0].geometry.location;
                if (window.map) {
                    window.map.setCenter(location);
                    window.map.setZoom(13);
                    showNotification(`Found ${locationName}!`, 'success');
                    console.log(`Found location: ${results[0].formatted_address}`);
                } else {
                    console.error('Map not available for centering');
                    showNotification('Map not ready. Please try again.', 'error');
                }
            } else {
                console.log(`Search failed for "${query}": ${status}`);
                searchIndex++;
                tryLocationSearch();
            }
        });
    }
    
    tryLocationSearch();
}

// Initialize autocomplete for search
function initSearchAutocomplete() {
    console.log('Initializing search autocomplete...');
    const searchInput = document.getElementById('citySearch');
    const suggestionsContainer = document.getElementById('searchSuggestions');
    
    if (!searchInput) {
        console.error('Search input not found');
        return;
    }
    
    if (!suggestionsContainer) {
        console.error('Suggestions container not found');
        return;
    }
    
    console.log('Search autocomplete elements found');
    
    // Add input event listener for autocomplete
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.trim();
        console.log('Input event triggered, query:', query);
        
        // Clear previous timeout
        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }
        
        // Hide suggestions if input is empty
        if (query.length < 2) {
            hideSuggestions();
            return;
        }
        
        // Debounce the search
        searchTimeout = setTimeout(() => {
            console.log('Getting suggestions for:', query);
            getSearchSuggestions(query);
        }, 300);
    });
    
    // Handle keyboard navigation
    searchInput.addEventListener('keydown', function(e) {
        if (!suggestionsContainer.style.display || suggestionsContainer.style.display === 'none') {
            return;
        }
        
        switch(e.key) {
            case 'ArrowDown':
                e.preventDefault();
                selectNextSuggestion();
                break;
            case 'ArrowUp':
                e.preventDefault();
                selectPreviousSuggestion();
                break;
            case 'Enter':
                e.preventDefault();
                if (selectedSuggestionIndex >= 0) {
                    selectSuggestion(selectedSuggestionIndex);
                } else {
                    const query = searchInput.value.trim();
                    if (query) {
                        searchForLocation(query);
                    }
                }
                break;
            case 'Escape':
                hideSuggestions();
                break;
        }
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
            hideSuggestions();
        }
    });
}

// Get search suggestions using geocoder
function getSearchSuggestions(query) {
    console.log('Getting suggestions for query:', query);
    
    // First try with hardcoded suggestions for testing
    const hardcodedSuggestions = getHardcodedSuggestions(query);
    if (hardcodedSuggestions.length > 0) {
        console.log('Using hardcoded suggestions:', hardcodedSuggestions);
        showSuggestions(hardcodedSuggestions);
        return;
    }
    
    if (!window.geocoder) {
        console.log('Geocoder not available, using hardcoded suggestions');
        return;
    }
    
    // Use geocoder to get suggestions
    window.geocoder.geocode({ 
        address: query,
        componentRestrictions: { country: 'us' } // Focus on US cities first
    }, function(results, status) {
        console.log('Geocoder response:', status, results);
        if (status === 'OK' && results) {
            // Filter and format results
            const suggestions = results
                .filter(result => {
                    const types = result.types;
                    return types.includes('locality') || types.includes('administrative_area_level_1');
                })
                .slice(0, 5)
                .map(result => ({
                    description: result.formatted_address,
                    main_text: result.address_components[0].long_name,
                    secondary_text: result.address_components.slice(1).map(comp => comp.long_name).join(', ')
                }));
            
            if (suggestions.length > 0) {
                showSuggestions(suggestions);
            } else {
                hideSuggestions();
            }
        } else {
            hideSuggestions();
        }
    });
}

// Get hardcoded suggestions for common searches
function getHardcodedSuggestions(query) {
    const suggestions = [
        { main_text: 'San Jose', secondary_text: 'CA, USA', description: 'San Jose, CA' },
        { main_text: 'San Francisco', secondary_text: 'CA, USA', description: 'San Francisco, CA' },
        { main_text: 'Los Angeles', secondary_text: 'CA, USA', description: 'Los Angeles, CA' },
        { main_text: 'New York', secondary_text: 'NY, USA', description: 'New York, NY' },
        { main_text: 'Chicago', secondary_text: 'IL, USA', description: 'Chicago, IL' },
        { main_text: 'London', secondary_text: 'UK', description: 'London, UK' },
        { main_text: 'Tokyo', secondary_text: 'Japan', description: 'Tokyo, Japan' },
        { main_text: 'Paris', secondary_text: 'France', description: 'Paris, France' },
        { main_text: 'Seattle', secondary_text: 'WA, USA', description: 'Seattle, WA' },
        { main_text: 'Boston', secondary_text: 'MA, USA', description: 'Boston, MA' },
        { main_text: 'Miami', secondary_text: 'FL, USA', description: 'Miami, FL' },
        { main_text: 'Denver', secondary_text: 'CO, USA', description: 'Denver, CO' },
        { main_text: 'Austin', secondary_text: 'TX, USA', description: 'Austin, TX' },
        { main_text: 'Portland', secondary_text: 'OR, USA', description: 'Portland, OR' },
        { main_text: 'Las Vegas', secondary_text: 'NV, USA', description: 'Las Vegas, NV' }
    ];
    
    const queryLower = query.toLowerCase();
    return suggestions.filter(suggestion => 
        suggestion.main_text.toLowerCase().includes(queryLower) ||
        suggestion.description.toLowerCase().includes(queryLower)
    ).slice(0, 5);
}

// Show search suggestions
function showSuggestions(suggestions) {
    console.log('Showing suggestions:', suggestions);
    const suggestionsContainer = document.getElementById('searchSuggestions');
    if (!suggestionsContainer) {
        console.error('Suggestions container not found in showSuggestions');
        return;
    }
    
    currentSuggestions = suggestions;
    selectedSuggestionIndex = -1;
    
    if (suggestions.length === 0) {
        hideSuggestions();
        return;
    }
    
    // Create suggestion HTML
    const suggestionsHTML = suggestions.map((suggestion, index) => {
        const mainText = suggestion.main_text || suggestion.description.split(',')[0];
        const secondaryText = suggestion.secondary_text || suggestion.description.split(',').slice(1).join(',').trim();
        
        return `
            <div class="search-suggestion" data-index="${index}">
                <div class="suggestion-main">${mainText}</div>
                <div class="suggestion-details">${secondaryText}</div>
            </div>
        `;
    }).join('');
    
    suggestionsContainer.innerHTML = suggestionsHTML;
    suggestionsContainer.style.display = 'block';
    console.log('Suggestions displayed');
    
    // Add click listeners to suggestions
    suggestionsContainer.querySelectorAll('.search-suggestion').forEach((suggestion, index) => {
        suggestion.addEventListener('click', () => selectSuggestion(index));
    });
}

// Hide search suggestions
function hideSuggestions() {
    const suggestionsContainer = document.getElementById('searchSuggestions');
    if (suggestionsContainer) {
        suggestionsContainer.style.display = 'none';
        currentSuggestions = [];
        selectedSuggestionIndex = -1;
    }
}

// Select next suggestion
function selectNextSuggestion() {
    if (currentSuggestions.length === 0) return;
    
    selectedSuggestionIndex = Math.min(selectedSuggestionIndex + 1, currentSuggestions.length - 1);
    updateSuggestionHighlight();
}

// Select previous suggestion
function selectPreviousSuggestion() {
    if (currentSuggestions.length === 0) return;
    
    selectedSuggestionIndex = Math.max(selectedSuggestionIndex - 1, -1);
    updateSuggestionHighlight();
}

// Update suggestion highlight
function updateSuggestionHighlight() {
    const suggestions = document.querySelectorAll('.search-suggestion');
    suggestions.forEach((suggestion, index) => {
        if (index === selectedSuggestionIndex) {
            suggestion.classList.add('highlighted');
        } else {
            suggestion.classList.remove('highlighted');
        }
    });
}

// Select a suggestion
function selectSuggestion(index) {
    if (index < 0 || index >= currentSuggestions.length) return;
    
    const suggestion = currentSuggestions[index];
    const searchInput = document.getElementById('citySearch');
    
    console.log('Selecting suggestion:', suggestion);
    
    // Set the input value
    searchInput.value = suggestion.description;
    
    // Hide suggestions
    hideSuggestions();
    
    // Perform the search directly with the selected location
    searchForLocation(suggestion.description);
}

// Make functions globally available
window.searchCity = searchCity;
window.searchForLocation = searchForLocation;
window.initSearch = initSearch;
