// Salon Database of Services & Rates
const salonServices = [
    { id: 's1', name: 'Signature Haircut & Blowdry', category: 'hair', price: 999, duration: '45 mins', desc: 'Precision cut tailored to your face shape followed by a luxurious blowdry.' },
    { id: 's2', name: 'Platinum Balayage & Highlights', category: 'hair', price: 4999, duration: '180 mins', desc: 'Custom hand-painted multidimensional highlights with premium gloss toner.' },
    { id: 's3', name: 'Keratin Smoothing Treatment', category: 'hair', price: 3999, duration: '120 mins', desc: 'Eliminates frizz and locks in intense mirror-like shine for up to 4 months.' },
    { id: 's4', name: 'Advanced Scalp Spa & Massage', category: 'hair', price: 1499, duration: '60 mins', desc: 'Deep cleansing, nourishing botanical oils, and stress-relieving head massage.' },
    
    { id: 's5', name: '24K Gold Luxury Facial', category: 'skin', price: 2999, duration: '75 mins', desc: 'Rejuvenating facial featuring pure 24K gold foil for radiant, glowing skin.' },
    { id: 's6', name: 'Hydra-Glow Deep Cleansing', category: 'skin', price: 2199, duration: '60 mins', desc: 'Multi-step infusion treatment to hydrate, extract impurities, and replenish skin.' },
    { id: 's7', name: 'Anti-Aging Collagen Treatment', category: 'skin', price: 3499, duration: '75 mins', desc: 'Restores firmness, smooths fine lines, and revitalizes dull complexion.' },
    { id: 's8', name: 'De-Tan Organic Fruit Cleanup', category: 'skin', price: 999, duration: '40 mins', desc: 'Gentle fruit enzyme exfoliation to instantly remove tan and restore brightness.' },

    { id: 's9', name: 'Royal Groom Beard Styling & Trim', category: 'grooming', price: 699, duration: '30 mins', desc: 'Precision beard sculpting, hot towel wrap, and soothing beard oil finish.' },
    { id: 's10', name: 'Gentleman Haircut & Styling', category: 'grooming', price: 799, duration: '40 mins', desc: 'Classic or contemporary fade cut with scalp massage and styling finish.' },
    { id: 's11', name: 'Executive Grooming Package', category: 'grooming', price: 1999, duration: '90 mins', desc: 'Haircut, beard sculpt, express facial, and classic manicure.' },
    { id: 's12', name: 'Aromatherapy Full Body Relaxer', category: 'grooming', price: 2499, duration: '60 mins', desc: 'Soothing full body massage using organic essential oils to melt away tension.' }
];

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initServiceFiltering();
    initWhatsAppCalculator();
});

// Mobile Hamburger Drawer
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const burgerDrawer = document.getElementById('burgerDrawer');
    const drawerClose = document.getElementById('drawerClose');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    function toggleMenu() {
        burgerDrawer.classList.toggle('active');
        drawerOverlay.classList.toggle('active');
    }

    if (menuToggle) menuToggle.addEventListener('click', toggleMenu);
    if (drawerClose) drawerClose.addEventListener('click', toggleMenu);
    if (drawerOverlay) drawerOverlay.addEventListener('click', toggleMenu);
    
    drawerLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });
}

// Feature 2: Service Category Filter Tabs (`feature-filter`)
function initServiceFiltering() {
    const servicesGrid = document.getElementById('servicesGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderServices(category) {
        if (!servicesGrid) return;
        const filtered = category === 'all' 
            ? salonServices 
            : salonServices.filter(s => s.category === category);

        servicesGrid.innerHTML = filtered.map(s => `
            <div class="service-card" data-category="${s.category}">
                <div>
                    <div class="service-card-header">
                        <h3>${s.name}</h3>
                        <span class="service-price">₹${s.price.toLocaleString()}</span>
                    </div>
                    <p>${s.desc}</p>
                </div>
                <div class="service-footer">
                    <span>⏱️ ${s.duration}</span>
                    <button class="btn-outline" style="padding: 0.3rem 0.8rem; font-size: 0.8rem;" onclick="addServiceToCalculator('${s.id}')">Select +</button>
                </div>
            </div>
        `).join('');
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            renderServices(category);
        });
    });

    renderServices('all');
}

// Feature 1: Auto Total WhatsApp Booking Widget (`feature-calculator`)
function initWhatsAppCalculator() {
    const selectableList = document.getElementById('selectableList');
    const summaryItems = document.getElementById('summaryItems');
    const totalAmount = document.getElementById('totalAmount');
    const btnTotal = document.getElementById('btnTotal');
    const whatsappBookingBtn = document.getElementById('whatsappBookingBtn');
    const clientName = document.getElementById('clientName');
    const clientDate = document.getElementById('clientDate');
    const clientTime = document.getElementById('clientTime');

    // Set minimum date to today
    if (clientDate) {
        const today = new Date().toISOString().split('T')[0];
        clientDate.min = today;
        clientDate.value = today;
    }

    // Populate Checkboxes
    if (selectableList) {
        selectableList.innerHTML = salonServices.map(s => `
            <label class="selectable-item">
                <div style="display: flex; align-items: center;">
                    <input type="checkbox" value="${s.id}" data-price="${s.price}" data-name="${s.name}" data-duration="${s.duration}">
                    <div class="selectable-label">
                        <span class="selectable-title">${s.name}</span>
                        <span class="selectable-meta">⏱️ ${s.duration} | ${s.category.toUpperCase()}</span>
                    </div>
                </div>
                <span class="selectable-price">₹${s.price.toLocaleString()}</span>
            </label>
        `).join('');

        selectableList.addEventListener('change', updateCalculatorSummary);
    }

    if (clientName) clientName.addEventListener('input', updateCalculatorSummary);
    if (clientDate) clientDate.addEventListener('change', updateCalculatorSummary);
    if (clientTime) clientTime.addEventListener('change', updateCalculatorSummary);

    if (whatsappBookingBtn) {
        whatsappBookingBtn.addEventListener('click', triggerWhatsAppBooking);
    }

    updateCalculatorSummary();
}

function addServiceToCalculator(serviceId) {
    const checkbox = document.querySelector(`input[value="${serviceId}"]`);
    if (checkbox) {
        checkbox.checked = true;
        // Trigger change event
        checkbox.dispatchEvent(new Event('change', { bubbles: true }));
        // Smooth scroll to calculator
        document.getElementById('calculator-section').scrollIntoView({ behavior: 'smooth' });
    }
}

function updateCalculatorSummary() {
    const checkboxes = document.querySelectorAll('.selectable-list input[type="checkbox"]:checked');
    const summaryItems = document.getElementById('summaryItems');
    const totalAmount = document.getElementById('totalAmount');
    const btnTotal = document.getElementById('btnTotal');
    const whatsappBookingBtn = document.getElementById('whatsappBookingBtn');
    const clientName = document.getElementById('clientName');
    const clientDate = document.getElementById('clientDate');
    const clientTime = document.getElementById('clientTime');

    let total = 0;
    let selectedListHTML = '';

    if (checkboxes.length === 0) {
        summaryItems.innerHTML = '<p class="no-selection">No services selected yet. Pick from the left or service list above!</p>';
    } else {
        selectedListHTML = Array.from(checkboxes).map(cb => {
            const price = parseInt(cb.getAttribute('data-price'));
            total += price;
            return `
                <div class="summary-item-row">
                    <span>${cb.getAttribute('data-name')}</span>
                    <span>₹${price.toLocaleString()}</span>
                </div>
            `;
        }).join('');
        summaryItems.innerHTML = selectedListHTML;
    }

    totalAmount.textContent = `₹${total.toLocaleString()}`;
    btnTotal.textContent = `₹${total.toLocaleString()}`;

    // Enable WhatsApp button if services selected and client details filled
    const hasName = clientName && clientName.value.trim().length > 0;
    const hasDate = clientDate && clientDate.value;
    const hasTime = clientTime && clientTime.value;

    if (checkboxes.length > 0 && hasName && hasDate && hasTime) {
        whatsappBookingBtn.removeAttribute('disabled');
    } else {
        whatsappBookingBtn.setAttribute('disabled', 'true');
    }
}

function triggerWhatsAppBooking() {
    const checkboxes = document.querySelectorAll('.selectable-list input[type="checkbox"]:checked');
    const clientName = document.getElementById('clientName').value.trim();
    const clientDate = document.getElementById('clientDate').value;
    const clientTime = document.getElementById('clientTime').value;

    let total = 0;
    let serviceNames = [];

    checkboxes.forEach(cb => {
        total += parseInt(cb.getAttribute('data-price'));
        serviceNames.push(cb.getAttribute('data-name'));
    });

    const message = `✨ *Aurelia Luxe Salon - Booking Request* ✨\n\n` +
        `👤 *Name:* ${clientName}\n` +
        `📅 *Date:* ${clientDate}\n` +
        `⏰ *Time:* ${clientTime}\n\n` +
        `🛍️ *Selected Services:*\n` +
        serviceNames.map(s => `• ${s}`).join('\n') + `\n\n` +
        `💰 *Total Estimate:* ₹${total.toLocaleString()}\n\n` +
        `Please confirm my appointment slot. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919876543210?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}
