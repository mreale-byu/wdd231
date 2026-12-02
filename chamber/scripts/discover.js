/* Builds the discover page, the place cards and the visitor message. */

import { places } from '../data/places.mjs';
import { discoverCard } from './discover-template.js';


function displayPlaces() {
    const container = document.querySelector('#discover-container');
    places.forEach(place => {
        container.appendChild(discoverCard(place));
    });
}


function displayMessage() {
    const MS_PER_DAY = 86400000;
    const STORAGE_KEY = 'discover-last-visit';
    const message = document.querySelector('#visitor-message');
    const lastVisit = Number(localStorage.getItem(STORAGE_KEY));
    const now = Date.now();

    if (!lastVisit) {
        message.textContent = 'Welcome! Let us know if you have any questions.';
    } else {
        const days = Math.floor((now - lastVisit) / MS_PER_DAY);

        if (days < 1) {
            message.textContent = 'Back so soon! Awesome!';
        } else {
            message.textContent = `You last visited ${days} ${days === 1 ? 'day' : 'days'} ago.`;
        }
    }
    localStorage.setItem(STORAGE_KEY, now);
}

displayPlaces();
displayMessage();



