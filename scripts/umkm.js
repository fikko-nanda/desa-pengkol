// ============================================
// UMKM Functionality for Desa Pengkol
// FINAL COMPATIBLE VERSION
// ============================================

// Global variables
let filteredUmkmData = [];
let allUmkmData = [];

// Initialize UMKM functionality
function initUMKM() {
    console.log('🚀 Initializing UMKM system...');
    
    // Cari data
    const umkmData = window.umkmData;
    const prestasiData = window.prestasiUMKM;
    const kategoriData = window.umkmCategories;
    
    if (umkmData && Array.isArray(umkmData)) {
        allUmkmData = umkmData;
        filteredUmkmData = [...allUmkmData];
        
        console.log(`✅ Loaded ${allUmkmData.length} UMKM products`);
        
        // Setup kategori default jika tidak ada
        if (!kategoriData || !Array.isArray(kategoriData)) {
            console.log('⚠️ No categories found, using default');
            window.umkmCategories = [
                { id: "makanan", name: "Makanan Olahan", icon: "🍲" },
                { id: "kerajinan", name: "Kerajinan Tangan", icon: "🎨" },
                { id: "pertanian", name: "Hasil Pertanian", icon: "🌾" },
                { id: "jasa", name: "Jasa", icon: "🛠️" }
            ];
        }
        
        // Setup prestasi jika ada
        if (prestasiData && Array.isArray(prestasiData)) {
            window.prestasiUMKM = prestasiData;
        } else {
            window.prestasiUMKM = [];
        }
        
        // Setup semua komponen
        setupUMKMEventListeners();
        populateFilters();
        renderPrestasi();
        renderUMKM();
        updateCounters();
        
        // Hide loading state
        setTimeout(() => {
            const loadingState = document.getElementById('loadingState');
            if (loadingState) {
                loadingState.style.display = 'none';
            }
            console.log('✨ UMKM system initialized successfully');
        }, 500);
        
    } else {
        console.error('❌ UMKM data not found!');
        console.log('🔍 Window.umkmData:', window.umkmData);
        showErrorState();
    }
}

// Populate filter dropdowns
function populateFilters() {
    console.log('🔧 Populating filter dropdowns...');
    
    // Populate category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter && window.umkmCategories) {
        // Clear existing options
        categoryFilter.innerHTML = '<option value="">Semua Kategori</option>';
        
        // Add category options
        window.umkmCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = `${category.icon} ${category.name}`;
            categoryFilter.appendChild(option);
        });
        
        console.log(`✅ Added ${window.umkmCategories.length} categories to filter`);
    }
    
    // Populate dukuh filter
    const dukuhFilter = document.getElementById('dukuhFilter');
    if (dukuhFilter && allUmkmData.length > 0) {
        // Get unique dukuh names
        const dukuhList = [...new Set(allUmkmData.map(umkm => umkm.dukuh).filter(Boolean))];
        
        // Clear existing options
        dukuhFilter.innerHTML = '<option value="">Semua Dukuh</option>';
        
        // Add dukuh options
        dukuhList.sort().forEach(dukuh => {
            const option = document.createElement('option');
            option.value = dukuh;
            option.textContent = `🏘️ ${dukuh}`;
            dukuhFilter.appendChild(option);
        });
        
        console.log(`✅ Added ${dukuhList.length} dukuh to filter`);
    }
}

// Setup event listeners
function setupUMKMEventListeners() {
    console.log('🔌 Setting up event listeners...');
    
    // Search input
    const searchInput = document.getElementById('umkmSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            setTimeout(filterUMKM, 300);
        });
    }
    
    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterUMKM);
    }
    
    // Dukuh filter
    const dukuhFilter = document.getElementById('dukuhFilter');
    if (dukuhFilter) {
        dukuhFilter.addEventListener('change', filterUMKM);
    }
    
    // Reset filter button
    const resetFilter = document.getElementById('resetFilter');
    if (resetFilter) {
        resetFilter.addEventListener('click', resetFilters);
    }
    
    // Reset empty state button
    const resetEmpty = document.getElementById('resetEmpty');
    if (resetEmpty) {
        resetEmpty.addEventListener('click', resetFilters);
    }
    
    // Register UMKM button
    const registerBtn = document.getElementById('registerUmkm');
    if (registerBtn) {
        registerBtn.addEventListener('click', showRegistrationForm);
    }
}

// Render prestasi UMKM
function renderPrestasi() {
    const prestasiList = document.getElementById('prestasiList');
    if (!prestasiList) return;
    
    if (!window.prestasiUMKM || window.prestasiUMKM.length === 0) {
        prestasiList.innerHTML = '<div class="prestasi-item">🏆 Belum ada prestasi tercatat</div>';
        return;
    }
    
    prestasiList.innerHTML = window.prestasiUMKM.map(prestasi => 
        `<div class="prestasi-item">🏆 ${prestasi}</div>`
    ).join('');
    
    console.log(`✅ Rendered ${window.prestasiUMKM.length} prestasi items`);
}

// Render UMKM cards
function renderUMKM() {
    const container = document.getElementById('umkmContainer');
    const emptyState = document.getElementById('emptyState');
    
    if (!container) {
        console.error('❌ UMKM container not found!');
        return;
    }
    
    console.log(`🎨 Rendering ${filteredUmkmData.length} UMKM cards...`);
    
    // Clear container
    container.innerHTML = '';
    
    // Check if there are products to show
    if (filteredUmkmData.length === 0) {
        console.log('ℹ️ No products to display');
        container.style.display = 'none';
        if (emptyState) {
            emptyState.style.display = 'block';
        }
        return;
    }
    
    // Show container and hide empty state
    container.style.display = 'grid';
    if (emptyState) {
        emptyState.style.display = 'none';
    }
    
    // Create and append each UMKM card
    filteredUmkmData.forEach((umkm, index) => {
        const card = createUMKMCard(umkm, index);
        container.appendChild(card);
    });
    
    console.log(`✅ Successfully rendered ${filteredUmkmData.length} UMKM cards`);
}

// Create a single UMKM card
function createUMKMCard(umkm, index) {
    // Get category info
    const categoryInfo = window.umkmCategories?.find(cat => cat.id === umkm.category) || { 
        name: umkm.category || 'Lainnya', 
        icon: '🛍️' 
    };
    
    // Handle image URL
    let imageUrl = umkm.image;
    if (!imageUrl || imageUrl.trim() === '') {
        imageUrl = `https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop`;
    }
    
    // Create card element
    const card = document.createElement('div');
    card.className = 'umkm-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    // Set card HTML - DIPERBAIKI SESUAI CSS ANDA
    card.innerHTML = `
        ${umkm.featured ? '<div class="umkm-badge">⭐ Produk Unggulan</div>' : ''}
        
        <div class="umkm-img-container">
            <img src="${imageUrl}" alt="${umkm.title}" class="umkm-img" loading="lazy"
                 onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop'">
            <div class="umkm-location">
                <i class="fas fa-map-marker-alt"></i> ${umkm.dukuh || 'Desa Pengkol'}
            </div>
        </div>
        
        <div class="umkm-content">
            <div class="umkm-category">
                ${categoryInfo.icon} ${categoryInfo.name}
            </div>
            
            <h3 class="umkm-title">${umkm.title}</h3>
            
            <div class="umkm-owner">
                <i class="fas fa-user"></i> ${umkm.owner}
            </div>
            
            <p class="umkm-description">${umkm.description}</p>
            
            <div class="umkm-details">
                <div class="umkm-price">
                    <i class="fas fa-tag"></i> ${umkm.price}
                </div>
                <div class="umkm-status">
                    <i class="fas fa-check-circle"></i> ${umkm.featured ? 'Unggulan' : 'Tersedia'}
                </div>
            </div>
            
            <div class="umkm-actions">
                <button class="btn-detail" onclick="showDetailModal(${umkm.id})">
                    <i class="fas fa-info-circle"></i> Detail
                </button>
                <button class="btn-contact" onclick="contactSeller('${umkm.contact}', '${umkm.owner}', '${umkm.title}')">
                    <i class="fas fa-phone-alt"></i> Hubungi
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Filter UMKM products
function filterUMKM() {
    const searchTerm = (document.getElementById('umkmSearch')?.value || '').toLowerCase().trim();
    const category = document.getElementById('categoryFilter')?.value || '';
    const dukuh = document.getElementById('dukuhFilter')?.value || '';
    
    console.log(`🔍 Filtering: Search="${searchTerm}", Category="${category}", Dukuh="${dukuh}"`);
    
    filteredUmkmData = allUmkmData.filter(umkm => {
        // Search filter
        let searchMatch = true;
        if (searchTerm) {
            searchMatch = 
                (umkm.title && umkm.title.toLowerCase().includes(searchTerm)) ||
                (umkm.description && umkm.description.toLowerCase().includes(searchTerm)) ||
                (umkm.owner && umkm.owner.toLowerCase().includes(searchTerm)) ||
                (umkm.dukuh && umkm.dukuh.toLowerCase().includes(searchTerm));
        }
        
        // Category filter
        const categoryMatch = !category || umkm.category === category;
        
        // Dukuh filter
        const dukuhMatch = !dukuh || umkm.dukuh === dukuh;
        
        return searchMatch && categoryMatch && dukuhMatch;
    });
    
    console.log(`📊 Filter results: ${filteredUmkmData.length} products found`);
    
    // Update display
    renderUMKM();
    updateCounters();
}

// Reset all filters
function resetFilters() {
    console.log('🔄 Resetting filters...');
    
    const searchInput = document.getElementById('umkmSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    const dukuhFilter = document.getElementById('dukuhFilter');
    
    if (searchInput) searchInput.value = '';
    if (categoryFilter) categoryFilter.value = '';
    if (dukuhFilter) dukuhFilter.value = '';
    
    filteredUmkmData = [...allUmkmData];
    
    renderUMKM();
    updateCounters();
    
    // Focus on search input
    if (searchInput) {
        searchInput.focus();
    }
}

// Update counters
function updateCounters() {
    const countElement = document.getElementById('umkmCount');
    const totalElement = document.getElementById('totalUmkm');
    
    if (countElement) {
        countElement.textContent = filteredUmkmData.length;
    }
    
    if (totalElement) {
        totalElement.textContent = allUmkmData.length;
    }
    
    console.log(`📈 Displaying: ${filteredUmkmData.length} of ${allUmkmData.length} products`);
}

// Show detail modal
function showDetailModal(umkmId) {
    const umkm = allUmkmData.find(u => u.id === umkmId);
    if (!umkm) {
        console.error(`❌ Product with ID ${umkmId} not found`);
        alert('Produk tidak ditemukan!');
        return;
    }
    
    const categoryInfo = window.umkmCategories?.find(cat => cat.id === umkm.category) || { 
        name: umkm.category || 'Lainnya', 
        icon: '🛍️' 
    };
    
    // Handle image URL
    let imageUrl = umkm.image;
    if (!imageUrl || imageUrl.trim() === '') {
        imageUrl = `https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop`;
    }
    
    const modalHTML = `
        <div class="modal-overlay" id="detailModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${umkm.title}</h2>
                    <button class="modal-close" onclick="closeModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="modal-image-container">
                        <img src="${imageUrl}" alt="${umkm.title}" class="modal-image"
                             onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop'">
                        ${umkm.featured ? '<span class="featured-badge">⭐ Produk Unggulan Desa</span>' : ''}
                    </div>
                    
                    <div class="modal-info-grid">
                        <div class="info-item">
                            <i class="fas fa-user"></i>
                            <div>
                                <h4>Pemilik</h4>
                                <p>${umkm.owner}</p>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <div>
                                <h4>Lokasi</h4>
                                <p>Dukuh ${umkm.dukuh || 'Desa Pengkol'}</p>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-tag"></i>
                            <div>
                                <h4>Kategori</h4>
                                <p>${categoryInfo.icon} ${categoryInfo.name}</p>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-tags"></i>
                            <div>
                                <h4>Harga</h4>
                                <p>${umkm.price}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="modal-description">
                        <h3><i class="fas fa-info-circle"></i> Deskripsi Produk</h3>
                        <p>${umkm.description}</p>
                    </div>
                    
                    <div class="modal-contact">
                        <h3><i class="fas fa-phone"></i> Kontak Penjual</h3>
                        <p><strong>Nomor Telepon:</strong> ${umkm.contact}</p>
                    </div>
                    
                    <div class="modal-actions">
                        <button class="btn-secondary" onclick="closeModal()">
                            <i class="fas fa-times"></i> Tutup
                        </button>
                        <button class="btn-primary" onclick="contactSeller('${umkm.contact}', '${umkm.owner}', '${umkm.title}')">
                            <i class="fas fa-phone-alt"></i> Hubungi Penjual
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('detailModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Show modal with animation
    setTimeout(() => {
        const modal = document.getElementById('detailModal');
        if (modal) {
            modal.style.opacity = '1';
            modal.style.transform = 'translateY(0)';
        }
    }, 10);
    
    // Close on overlay click
    modalContainer.querySelector('.modal-overlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    // Close on ESC key
    const closeOnEsc = function(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', closeOnEsc);
        }
    };
    document.addEventListener('keydown', closeOnEsc);
}

// Close modal
function closeModal() {
    const modal = document.getElementById('detailModal');
    if (modal) {
        modal.style.opacity = '0';
        modal.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            modal.remove();
            // Restore body scroll
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Contact seller function
function contactSeller(phone, name, product) {
    if (!phone || phone.trim() === '') {
        alert('Nomor kontak penjual tidak tersedia.');
        return;
    }
    
    // Format phone number (remove non-digits)
    const cleanPhone = phone.replace(/\D/g, '');
    
    // Ensure phone starts with 62 (Indonesia country code)
    let formattedPhone = cleanPhone;
    if (formattedPhone.startsWith('0')) {
        formattedPhone = '62' + formattedPhone.substring(1);
    } else if (!formattedPhone.startsWith('62')) {
        formattedPhone = '62' + formattedPhone;
    }
    
    // Create WhatsApp message
    const message = `Halo ${name}, saya tertarik dengan produk "${product}" yang ada di website UMKM Desa Pengkol. Bisa info lebih lanjut?`;
    const whatsappURL = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
    
    // Try to open WhatsApp in new tab
    const newWindow = window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    
    // Fallback if popup blocked
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        if (confirm(`Buka WhatsApp untuk menghubungi ${name}?\n\nProduk: ${product}`)) {
            window.location.href = whatsappURL;
        }
    }
}

// Show registration form
function showRegistrationForm() {
    const formHTML = `
        <div class="modal-overlay" id="registrationModal">
            <div class="modal-content" style="max-width: 500px;">
                <div class="modal-header">
                    <h2><i class="fas fa-clipboard-list"></i> Pendaftaran UMKM Desa Pengkol</h2>
                    <button class="modal-close" onclick="closeRegistrationModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="info-box">
                        <h4><i class="fas fa-info-circle"></i> Informasi Pendaftaran</h4>
                        <p>Untuk mendaftarkan UMKM Anda ke dalam sistem website Desa Pengkol, silakan:</p>
                    </div>
                    
                    <div class="steps">
                        <div class="step">
                            <span class="step-number">1</span>
                            <div class="step-content">
                                <h5>Kumpulkan Dokumen</h5>
                                <p>Fotokopi KTP, KK, dan foto produk</p>
                            </div>
                        </div>
                        <div class="step">
                            <span class="step-number">2</span>
                            <div class="step-content">
                                <h5>Datang ke Kantor Desa</h5>
                                <p>Jam kerja: Senin-Jumat, 08:00-15:00 WIB</p>
                            </div>
                        </div>
                        <div class="step">
                            <span class="step-number">3</span>
                            <div class="step-content">
                                <h5>Isi Formulir</h5>
                                <p>Isi data lengkap UMKM Anda</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="contact-info">
                        <h4><i class="fas fa-phone-alt"></i> Kontak Pendaftaran</h4>
                        <p><strong>Bapak Surya (Bidang UMKM):</strong> 0812-3456-7890</p>
                        <p><strong>Ibu Rina (Admin Desa):</strong> 0821-9876-5432</p>
                        <p><strong>Alamat Kantor Desa:</strong> Jl. Raya Pengkol No. 10, Gunungkidul</p>
                    </div>
                    
                    <div class="modal-actions" style="margin-top: 20px;">
                        <button class="btn-secondary" onclick="closeRegistrationModal()">
                            <i class="fas fa-times"></i> Tutup
                        </button>
                        <button class="btn-primary" onclick="contactSeller('081234567890', 'Bapak Surya', 'Pendaftaran UMKM')">
                            <i class="fas fa-phone"></i> Hubungi Sekarang
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = formHTML;
    document.body.appendChild(modalContainer);
    
    // Show modal
    setTimeout(() => {
        const modal = document.getElementById('registrationModal');
        if (modal) {
            modal.style.opacity = '1';
            modal.style.transform = 'translateY(0)';
        }
    }, 10);
}

// Close registration modal
function closeRegistrationModal() {
    const modal = document.getElementById('registrationModal');
    if (modal) {
        modal.style.opacity = '0';
        modal.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Show error state
function showErrorState() {
    const container = document.getElementById('umkmContainer');
    const loadingState = document.getElementById('loadingState');
    const emptyState = document.getElementById('emptyState');
    
    if (loadingState) {
        loadingState.innerHTML = `
            <div style="text-align: center; padding: 50px 20px;">
                <div style="font-size: 3rem; color: var(--danger-color); margin-bottom: 20px;">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h3 style="color: var(--danger-color); margin-bottom: 15px;">Data UMKM Tidak Dapat Dimuat</h3>
                <p style="color: var(--gray-color); margin-bottom: 25px;">
                    Silakan refresh halaman atau hubungi admin website
                </p>
                <div style="display: flex; flex-direction: column; gap: 10px; align-items: center;">
                    <button onclick="location.reload()" class="btn-primary" style="padding: 12px 24px;">
                        <i class="fas fa-redo"></i> Refresh Halaman
                    </button>
                </div>
            </div>
        `;
    }
    
    // Hide other elements
    if (container) container.style.display = 'none';
    if (emptyState) emptyState.style.display = 'none';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM Content Loaded - Starting UMKM System');
    
    // Show loading state
    const loadingState = document.getElementById('loadingState');
    if (loadingState) {
        loadingState.style.display = 'block';
    }
    
    // Simple check for data - wait a bit for all scripts to load
    setTimeout(() => {
        console.log('🔍 Checking for UMKM data...');
        
        if (window.umkmData && Array.isArray(window.umkmData)) {
            console.log(`✅ Found umkmData with ${window.umkmData.length} items`);
            initUMKM();
        } else {
            console.error('❌ window.umkmData is not defined or not an array');
            
            // Wait a bit more and try again
            setTimeout(() => {
                if (window.umkmData && Array.isArray(window.umkmData)) {
                    console.log(`✅ Found umkmData on second attempt`);
                    initUMKM();
                } else {
                    console.error('❌ Still no data found');
                    showErrorState();
                }
            }, 1000);
        }
    }, 100);
});

// Make functions available globally
window.showDetailModal = showDetailModal;
window.closeModal = closeModal;
window.contactSeller = contactSeller;
window.showRegistrationForm = showRegistrationForm;
window.closeRegistrationModal = closeRegistrationModal;
window.resetFilters = resetFilters;
window.filterUMKM = filterUMKM;
window.initUMKM = initUMKM;