
const destinations = [
    { name: 'Bora Bora', interests: ['beaches'], budget: 'high' },
    { name: 'Swiss Alps', interests: ['mountains'], budget: 'high' },
    { name: 'Tokyo', interests: ['cities'], budget: 'medium' },
    { name: 'Bali', interests: ['beaches', 'mountains'], budget: 'medium' },
    { name: 'New York', interests: ['cities'], budget: 'high' },
    { name: 'Patagonia', interests: ['mountains'], budget: 'low' },
    { name: 'Phuket', interests: ['beaches'], budget: 'low' }
];

const preferencesForm = document.getElementById('preferences-form');
const recommendationsContainer = document.getElementById('recommendations-container');

preferencesForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const interests = document.getElementById('interests').value.toLowerCase();
    const budget = document.getElementById('budget').value;

    const recommendedDestinations = destinations.filter(destination => {
        const interestMatch = destination.interests.some(interest => interests.includes(interest));
        const budgetMatch = destination.budget === budget;
        return interestMatch && budgetMatch;
    });

    displayRecommendations(recommendedDestinations);
});

function displayRecommendations(destinations) {
    recommendationsContainer.innerHTML = '';

    if (destinations.length === 0) {
        recommendationsContainer.innerHTML = '<p>No recommendations found for your preferences.</p>';
        return;
    }

    destinations.forEach(destination => {
        const destinationElement = document.createElement('div');
        destinationElement.classList.add('destination');
        destinationElement.innerHTML = `
            <h3>${destination.name}</h3>
            <p>Interests: ${destination.interests.join(', ')}</p>
            <p>Budget: ${destination.budget}</p>
        `;
        recommendationsContainer.appendChild(destinationElement);
    });
}

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = 'Light Mode';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = 'Light Mode';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = 'Dark Mode';
    }
});
