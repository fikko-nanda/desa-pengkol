// Main JavaScript untuk Desa Pengkol

// DOM Elements
const dukuhContainer = document.getElementById('dukuhContainer');
const legendContainer = document.getElementById('legendContainer');
const wisataContainer = document.getElementById('wisataContainer');
const calendarContainer = document.getElementById('calendar');
const galleryTabs = document.querySelectorAll('.tab-btn');
const galleryContainer = document.getElementById('galleryContainer');

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load all data
    renderStats();
    renderDukuh();
    renderDukuhLegend();
    renderWisata();
    renderCalendar();
    renderGallery('alam'); // Default tab
    
    // Initialize event listeners
    initEventListeners();
    initMobileMenu();
    
    // Initialize gallery tabs
    initGalleryTabs();
    
    // Smooth scrolling dengan offset untuk header fixed
    initSmoothScrolling();
});

// Render Statistics Desa Pengkol
function renderStats() {
    if (!statsContainer) return;
    
    const statsHTML = `
        <div class="stat-card">
            <div class="stat-icon">👥</div>
            <span class="stat-number" id="statPenduduk">${desaStats.totalPenduduk.toLocaleString()}</span>
            <span class="stat-label">Jiwa Penduduk</span>
        </div>
        <div class="stat-card">
            <div class="stat-icon">🏠</div>
            <span class="stat-number" id="statKK">${desaStats.totalKK}</span>
            <span class="stat-label">Kepala Keluarga</span>
        </div>
        <div class="stat-card">
            <div class="stat-icon">📏</div>
            <span class="stat-number" id="statLuas">${desaStats.luasWilayah} Ha</span>
            <span class="stat-label">Luas Wilayah</span>
        </div>
        <div class="stat-card">
            <div class="stat-icon">🗺️</div>
            <span class="stat-number" id="statDukuh">${desaStats.jumlahDukuh}</span>
            <span class="stat-label">Jumlah Dukuh</span>
        </div>
    `;
    
    statsContainer.innerHTML = statsHTML;
    
    // Populate kepemimpinan data
    const kepemimpinanDiv = document.getElementById('kepemimpinanData');
    if (kepemimpinanDiv) {
        kepemimpinanDiv.innerHTML = `
            <div class="profile-item">
                <span class="profile-label">Kepala Desa:</span>
                <span>${kepemimpinanData.kepalaDesa}</span>
            </div>
            <div class="profile-item">
                <span class="profile-label">Sekretaris Desa:</span>
                <span>${kepemimpinanData.sekretarisDesa}</span>
            </div>
            <div class="profile-item">
                <span class="profile-label">Periode:</span>
                <span>${kepemimpinanData.periode}</span>
            </div>
            <div class="profile-item">
                <span class="profile-label">Kepala Dusun:</span>
                <span>${kepemimpinanData.kadus}</span>
            </div>
        `;
    }
}

// Render 10 Dukuh
function renderDukuh() {
    if (!dukuhContainer) return;
    
    let dukuhHTML = '';
    
    dukuhData.forEach((dukuh, index) => {
        dukuhHTML += `
            <div class="dukuh-card" data-dukuh-id="${dukuh.id}">
                <div class="dukuh-header">
                    <div class="dukuh-number">${index + 1}</div>
                    <h3 class="dukuh-name">${dukuh.name}</h3>
                </div>
                
                <div class="dukuh-stats">
                    <div class="dukuh-stat">
                        <span class="stat-value">RW ${dukuh.rw}</span>
                        <span class="stat-label">Rukun Warga</span>
                    </div>
                    <div class="dukuh-stat">
                        <span class="stat-value">${dukuh.rt} RT</span>
                        <span class="stat-label">Rukun Tetangga</span>
                    </div>
                    <div class="dukuh-stat">
                        <span class="stat-value">${dukuh.jumlahKK} KK</span>
                        <span class="stat-label">Kepala Keluarga</span>
                    </div>
                    <div class="dukuh-stat">
                        <span class="stat-value">${dukuh.jumlahPenduduk}</span>
                        <span class="stat-label">Jiwa</span>
                    </div>
                </div>
                
                <div class="dukuh-detail">
                    <div class="detail-item">
                        <span class="detail-label">Kepala Dukuh:</span>
                        <span>${dukuh.kepalaDukuh}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Karakteristik:</span>
                        <span>${dukuh.karakteristik}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Potensi:</span>
                        <span>${dukuh.potensi}</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    dukuhContainer.innerHTML = dukuhHTML;
    
    // Add click event to dukuh cards
    document.querySelectorAll('.dukuh-card').forEach(card => {
        card.addEventListener('click', function() {
            const dukuhId = this.getAttribute('data-dukuh-id');
            showDukuhDetail(dukuhId);
        });
    });
}

// Render Dukuh Legend
function renderDukuhLegend() {
    if (!legendContainer) return;
    
    let legendHTML = '';
    
    dukuhData.forEach((dukuh, index) => {
        legendHTML += `
            <div class="legend-item" data-dukuh-id="${dukuh.id}">
                <div class="legend-color dukuh-${index + 1}"></div>
                <span>${dukuh.name} (${dukuh.jumlahPenduduk} jiwa)</span>
            </div>
        `;
    });
    
    legendContainer.innerHTML = legendHTML;
    
    // Add click event to legend items
    document.querySelectorAll('.legend-item').forEach(item => {
        item.addEventListener('click', function() {
            const dukuhId = this.getAttribute('data-dukuh-id');
            scrollToDukuh(dukuhId);
        });
    });
}

// Show Dukuh Detail Modal
function showDukuhDetail(dukuhId) {
    const dukuh = dukuhData.find(d => d.id == dukuhId);
    if (!dukuh) return;
    
    const modalHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Detail Dukuh ${dukuh.name}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="dukuh-info">
                        <div class="info-row">
                            <span class="info-label">Kepala Dukuh:</span>
                            <span class="info-value">${dukuh.kepalaDukuh}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Struktur:</span>
                            <span class="info-value">RW ${dukuh.rw} • ${dukuh.rt} RT</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Jumlah Penduduk:</span>
                            <span class="info-value">${dukuh.jumlahPenduduk} jiwa (${dukuh.jumlahKK} KK)</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Karakteristik:</span>
                            <span class="info-value">${dukuh.karakteristik}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Potensi Unggulan:</span>
                            <span class="info-value">${dukuh.potensi}</span>
                        </div>
                    </div>
                    
                    <div class="modal-actions">
                        <button class="btn-secondary" onclick="showUMKMDukuh('${dukuh.name}')">
                            <i class="fas fa-store"></i> Lihat UMKM
                        </button>
                        <button class="btn-primary" onclick="contactKepalaDukuh('${dukuh.kepalaDukuh}')">
                            <i class="fas fa-phone-alt"></i> Hubungi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const modal = document.createElement('div');
    modal.innerHTML = modalHTML;
    document.body.appendChild(modal);
    
    // Add close functionality
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            modal.remove();
        }
    });
    
    // Add ESC key listener
    document.addEventListener('keydown', function closeModal(e) {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', closeModal);
        }
    });
}

// Scroll to specific dukuh
function scrollToDukuh(dukuhId) {
    const dukuhCard = document.querySelector(`[data-dukuh-id="${dukuhId}"]`);
    if (dukuhCard) {
        dukuhCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Add highlight effect
        dukuhCard.style.boxShadow = '0 0 0 3px var(--accent-color)';
        setTimeout(() => {
            dukuhCard.style.boxShadow = '';
        }, 2000);
    }
}

// Show UMKM by Dukuh
function showUMKMDukuh(dukuhName) {
    // Filter UMKM by dukuh
    const filteredUMKM = umkmData.filter(umkm => umkm.dukuh === dukuhName);
    
    if (filteredUMKM.length === 0) {
        alert(`Belum ada data UMKM untuk Dukuh ${dukuhName}`);
        return;
    }
    
    let message = `UMKM di Dukuh ${dukuhName}:\n\n`;
    filteredUMKM.forEach(umkm => {
        message += `• ${umkm.title}\n`;
        message += `  Pemilik: ${umkm.owner}\n`;
        message += `  Kontak: ${umkm.contact}\n\n`;
    });
    
    alert(message);
}

// Contact Kepala Dukuh
function contactKepalaDukuh(kepalaDukuh) {
    // In real implementation, this would fetch contact from database
    const contacts = {
        "Bapak Sutrisno": "0812-3456-7890",
        "Bapak Marjuki": "0813-4567-8901",
        "Ibu Siti Aminah": "0814-5678-9012",
        "Bapak Joko Prasetyo": "0815-6789-0123",
        "Bapak Suparman": "0816-7890-1234",
        "Bapak Riyanto": "0817-8901-2345",
        "Ibu Sri Mulyani": "0818-9012-3456",
        "Bapak Agus Santoso": "0819-0123-4567",
        "Bapak Budi Hartono": "0820-1234-5678",
        "Ibu Ratna Dewi": "0821-2345-6789"
    };
    
    const phone = contacts[kepalaDukuh] || "Tidak tersedia";
    const confirmContact = confirm(`Hubungi ${kepalaDukuh}?\n\nNomor: ${phone}\n\nKlik OK untuk menghubungi via WhatsApp.`);
    
    if (confirmContact && phone !== "Tidak tersedia") {
        const whatsappURL = `https://wa.me/${phone.replace(/\D/g, '')}`;
        window.open(whatsappURL, '_blank');
    }
}

// Render Potensi Wisata
function renderWisata() {
    if (!wisataContainer) return;
    
    let wisataHTML = '';
    
    wisataData.forEach(wisata => {
        wisataHTML += `
            <div class="wisata-card">
                <img src="${wisata.image || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800'}" 
                     alt="${wisata.name}" class="wisata-img">
                <div class="wisata-content">
                    <span class="wisata-type">${wisata.type}</span>
                    <h4 class="wisata-title">${wisata.name}</h4>
                    <div class="wisata-location">
                        <i class="fas fa-map-marker-alt"></i> ${wisata.location}
                    </div>
                    <p>${wisata.description}</p>
                    <div class="wisata-facilities">
                        <small><strong>Fasilitas:</strong> ${wisata.facilities}</small>
                    </div>
                </div>
            </div>
        `;
    });
    
    wisataContainer.innerHTML = wisataHTML;
}

// Render Calendar
function renderCalendar() {
    if (!calendarContainer) return;
    
    let calendarHTML = '';
    
    kalenderTetap.forEach(day => {
        calendarHTML += `
            <div class="calendar-day">
                <div class="day-name">${day.hari}</div>
                <div class="day-activity">${day.kegiatan}</div>
                <div class="day-time">${day.waktu}</div>
            </div>
        `;
    });
    
    calendarContainer.innerHTML = calendarHTML;
}

// Initialize Gallery Tabs
function initGalleryTabs() {
    galleryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            galleryTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get tab type
            const tabType = this.getAttribute('data-tab');
            
            // Render gallery for selected tab
            renderGallery(tabType);
        });
    });
}

// Render Gallery based on tab
function renderGallery(tabType) {
    if (!galleryContainer) return;
    
    const images = galleryData[tabType] || [];
    
    let galleryHTML = '';
    
    images.forEach(image => {
        galleryHTML += `
            <div class="gallery-item" onclick="openGalleryModal('${image.url}', '${image.title}')">
                <img src="${image.url}" alt="${image.title}">
                <div class="gallery-overlay">
                    <span>${image.title}</span>
                </div>
            </div>
        `;
    });
    
    galleryContainer.innerHTML = galleryHTML;
}

// Open Gallery Modal
function openGalleryModal(imageUrl, title) {
    const modalHTML = `
        <div class="gallery-modal">
            <div class="gallery-modal-content">
                <button class="gallery-close">&times;</button>
                <img src="${imageUrl}" alt="${title}">
                <div class="gallery-caption">${title}</div>
            </div>
        </div>
    `;
    
    const modal = document.createElement('div');
    modal.innerHTML = modalHTML;
    document.body.appendChild(modal);
    
    // Add close functionality
    modal.querySelector('.gallery-close').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.querySelector('.gallery-modal').addEventListener('click', (e) => {
        if (e.target.classList.contains('gallery-modal')) {
            modal.remove();
        }
    });
    
    // Add ESC key listener
    document.addEventListener('keydown', function closeModal(e) {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', closeModal);
        }
    });
}

// Initialize Smooth Scrolling with header offset
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (window.innerWidth <= 768 && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                }
                
                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                // Scroll to element
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(targetId);
            }
        });
    });
}

// Update active navigation link
function updateActiveNavLink(sectionId) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === sectionId) {
            link.classList.add('active');
        }
    });
}

// Add CSS for modals
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        padding: 20px;
    }
    
    .modal-content {
        background: white;
        border-radius: var(--border-radius);
        max-width: 500px;
        width: 100%;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        animation: modalFadeIn 0.3s ease-out;
    }
    
    @keyframes modalFadeIn {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .modal-header {
        padding: 20px;
        border-bottom: 2px solid var(--light-gray);
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .modal-header h3 {
        color: var(--primary-color);
        margin: 0;
        font-size: 1.4rem;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 2rem;
        color: var(--gray-color);
        cursor: pointer;
        line-height: 1;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .modal-close:hover {
        color: var(--primary-color);
    }
    
    .modal-body {
        padding: 20px;
    }
    
    .dukuh-info {
        margin-bottom: 20px;
    }
    
    .info-row {
        display: flex;
        margin-bottom: 15px;
        padding-bottom: 15px;
        border-bottom: 1px solid var(--light-gray);
    }
    
    .info-row:last-child {
        border-bottom: none;
        margin-bottom: 0;
        padding-bottom: 0;
    }
    
    .info-label {
        font-weight: 600;
        color: var(--primary-color);
        min-width: 150px;
    }
    
    .info-value {
        flex: 1;
        color: var(--gray-color);
    }
    
    .modal-actions {
        display: flex;
        gap: 15px;
        margin-top: 20px;
    }
    
    .gallery-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        padding: 20px;
    }
    
    .gallery-modal-content {
        position: relative;
        max-width: 90%;
        max-height: 90vh;
    }
    
    .gallery-modal-content img {
        max-width: 100%;
        max-height: 80vh;
        object-fit: contain;
        border-radius: 5px;
    }
    
    .gallery-close {
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .gallery-caption {
        color: white;
        text-align: center;
        margin-top: 15px;
        font-size: 1.1rem;
    }
    
    .gallery-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: rgba(0,0,0,0.7);
        color: white;
        padding: 10px;
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .gallery-item:hover .gallery-overlay {
        opacity: 1;
    }
`;
document.head.appendChild(modalStyles);

// Tambahkan di bagian akhir main.js (sebelum penutup)

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Active navigation based on scroll
function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavOnScroll);

// Add decorative circles to sections
function addDecorativeElements() {
    const sections = document.querySelectorAll('.section');
    
    sections.forEach((section, index) => {
        if (index % 2 === 0) {
            const circle1 = document.createElement('div');
            circle1.className = 'decorative-circle circle-1';
            section.appendChild(circle1);
            
            const circle2 = document.createElement('div');
            circle2.className = 'decorative-circle circle-2';
            section.appendChild(circle2);
        }
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    addDecorativeElements();
    
    // Animate elements on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    document.querySelectorAll('.stat-card, .profile-card, .dukuh-card, .umkm-card').forEach(el => {
        observer.observe(el);
    });
});

// Add hover effect for cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.stat-card, .profile-card, .dukuh-card, .umkm-card, .agenda-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '';
        });
    });
});

// Add loading animation for images
function preloadImages() {
    const images = document.querySelectorAll('img');
    let loadedCount = 0;
    const totalImages = images.length;
    
    images.forEach(img => {
        const tempImg = new Image();
        tempImg.src = img.src;
        tempImg.onload = () => {
            loadedCount++;
            img.classList.add('loaded');
            
            // Update progress if needed
            if (loadedCount === totalImages) {
                console.log('All images loaded');
            }
        };
    });
}

// Smooth scroll to top button
function addScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--gradient-primary);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 15px rgba(30, 86, 49, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
            scrollBtn.style.transform = 'translateY(0)';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
            scrollBtn.style.transform = 'translateY(20px)';
        }
    });
    
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize all enhancements
document.addEventListener('DOMContentLoaded', function() {
    addScrollToTop();
    preloadImages();
    updateActiveNavOnScroll();
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Tab key navigation focus styles
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('click', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Add CSS for keyboard navigation
const keyboardStyles = document.createElement('style');
keyboardStyles.textContent = `
    .keyboard-navigation *:focus {
        outline: 3px solid var(--accent-color) !important;
        outline-offset: 2px !important;
    }
    
    .scroll-to-top:hover {
        transform: translateY(-5px) scale(1.1) !important;
        box-shadow: 0 8px 25px rgba(30, 86, 49, 0.4) !important;
    }
    
    .animated {
        animation: fadeInUp 0.6s ease-out forwards;
    }
    
    img.loaded {
        animation: fadeIn 0.5s ease-out;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(keyboardStyles);

// Make functions available globally
window.showDukuhDetail = showDukuhDetail;
window.showUMKMDukuh = showUMKMDukuh;
window.contactKepalaDukuh = contactKepalaDukuh;
window.openGalleryModal = openGalleryModal;