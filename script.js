const display = document.getElementById('display');

// Global Local Storage Memory Arrays
let contactsDirectory = JSON.parse(localStorage.getItem('calcContacts')) || [];

function appendValue(value) {
    if (display.value === 'Error' || display.value === '0') {
        display.value = '';
    }
    if (value === '.' && display.value.endsWith('.')) return;
    display.value += value;
}

function clearScreen() {
    display.value = '';
}

function deleteDigit() {
    if (display.value === 'Error') {
        clearScreen();
    } else {
        display.value = display.value.toString().slice(0, -1);
    }
}

function calculateResult() {
    if (!display.value.trim()) return;
    try {
        let result = Function('"use strict";return (' + display.value + ')')();
        if (result === undefined || isNaN(result) || !isFinite(result)) {
            display.value = 'Error';
            return;
        }
        if (result % 1 !== 0) {
            result = parseFloat(result.toFixed(4));
        }
        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}

// 🌐 Panel Switch Navigation Logic
function switchTab(targetTab) {
    document.querySelectorAll('.nav-tab').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.panel-content').forEach(el => el.classList.add('hidden'));

    if (targetTab === 'weather') {
        document.getElementById('tab-weather').classList.add('active');
        document.getElementById('weather-panel').classList.remove('hidden');
    } else {
        document.getElementById('tab-contacts').classList.add('active');
        document.getElementById('contacts-panel').classList.remove('hidden');
        renderContactsList();
    }
}

// 🌦️ Environment Sensor Simulation Logic
function fetchSimulatedWeather() {
    document.getElementById('temp-display').innerText = "Scanning...";
    document.getElementById('humidity-display').innerText = "Scanning...";

    setTimeout(() => {
        // Random environmental metrics simulation boundaries
        const calculatedTemp = (Math.random() * (42 - 22) + 22).toFixed(1); 
        const calculatedHumidity = Math.floor(Math.random() * (85 - 40) + 40);

        document.getElementById('temp-display').innerText = `${calculatedTemp}°C`;
        document.getElementById('humidity-display').innerText = `${calculatedHumidity}%`;
    }, 900);
}

// 📞 Phone Directory Operations Logic
function saveContact() {
    const nameInput = document.getElementById('contact-name');
    const phoneInput = document.getElementById('contact-phone');

    const nameValue = nameInput.value.trim();
    const phoneValue = phoneInput.value.trim();

    if (!nameValue || phoneValue.length !== 10 || isNaN(phoneValue)) {
        alert("Please assign a structural entry Name and a valid 10-digit number.");
        return;
    }

    const contactObject = { name: nameValue, phone: phoneValue };
    contactsDirectory.push(contactObject);
    localStorage.setItem('calcContacts', JSON.stringify(contactsDirectory));

    // Clear dynamic element input states
    nameInput.value = '';
    phoneInput.value = '';
    renderContactsList();
}

function renderContactsList() {
    const listWrapper = document.getElementById('contacts-list');
    listWrapper.innerHTML = '';

    if (contactsDirectory.length === 0) {
        listWrapper.innerHTML = `<li class="empty-msg">No contacts stored yet.</li>`;
        return;
    }

    contactsDirectory.forEach((contact) => {
        const itemRow = document.createElement('li');
        itemRow.innerHTML = `<strong>${contact.name}</strong> <span class="phone-span">${contact.phone}</span>`;
        listWrapper.appendChild(itemRow);
    });
}

// Core Physical Keyboard Event Interceptors Setup
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if ((key >= '0' && key <= '9') || key === '.' || key === '+' || key === '-' || key === '*' || key === '/') {
        appendValue(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculateResult();
    } else if (key === 'Backspace') {
        deleteDigit();
    } else if (key === 'Escape') {
        clearScreen();
    }
});

// Auto-run trigger on startup initialization context
window.onload = () => {
    fetchSimulatedWeather();
};