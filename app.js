/* ==========================================================================
   PRODUCT DATA CONFIGURATION
   ========================================================================== */
const PRODUCTS = {
    'lifestyle-classic': {
        name: 'Pack Lifestyle Milionário (Classic)',
        price: 'R$ 19,99',
        pixKey: '00020101021226830014br.gov.bcb.pix2561qrcode.owem.com.br/v2/qr/cob/9b810cc90ba14eb587f6ca2cd91b2b795204000053039865802BR5924OAKMONT ENTERPRISES LTDA6009SAO PAULO62070503***6304CA9E',
        checkoutUrl: 'https://checkoutseguro.ru/checkout/cmrgt1vev04ou01oakboa40b9?offer=K2HKU5W',
        files: [
            {
                name: 'PACK LIFESTYLE MILIONÁRIO.zip',
                size: '608.8 MB',
                path: 'https://drive.google.com/file/d/1hImU7STvS4sZj5VsN-jfRC889eHoOZWd/view?usp=sharing'
            }
        ]
    },
    'lifestyle-huge': {
        name: 'Pack +2000 Vídeos Lifestyle Milionário',
        price: 'R$ 19,99',
        pixKey: '00020101021226830014br.gov.bcb.pix2561qrcode.owem.com.br/v2/qr/cob/9b810cc90ba14eb587f6ca2cd91b2b795204000053039865802BR5924OAKMONT ENTERPRISES LTDA6009SAO PAULO62070503***6304CA9E',
        checkoutUrl: 'https://checkoutseguro.ru/checkout/cmrgtvfsz05fx01okegps81v5?offer=Q5U7RVX',
        files: [
            {
                name: 'Pack com + de 2000 Vídeos lifestyle Milionário.zip',
                size: '1.59 GB',
                path: 'https://drive.google.com/file/d/1KVCDTgP_YaqQPGvMqxAE1ex6WY08OQZr/view?usp=sharing'
            }
        ]
    },
    'movies-series': {
        name: 'Pack com Vídeos de Filmes e Séries',
        price: 'R$ 19,99',
        pixKey: '00020101021226830014br.gov.bcb.pix2561qrcode.owem.com.br/v2/qr/cob/9b810cc90ba14eb587f6ca2cd91b2b795204000053039865802BR5924OAKMONT ENTERPRISES LTDA6009SAO PAULO62070503***6304CA9E',
        checkoutUrl: 'https://checkoutseguro.ru/checkout/cmrguw2cy06vf01oab015ywc8?offer=KXATVPA',
        files: [
            {
                name: 'Pack com Vídeos de Filmes e Séries.zip',
                size: '2.14 GB',
                path: 'https://drive.google.com/file/d/1aYQmfE8FWTO2_Ek_uXYOtdlPuHyMHwxp/view?usp=sharing'
            }
        ]
    },
    'background-satisfying': {
        name: 'Pack Vídeos de Fundo Lifestyle',
        price: 'R$ 19,99',
        pixKey: '00020101021226830014br.gov.bcb.pix2561qrcode.owem.com.br/v2/qr/cob/9b810cc90ba14eb587f6ca2cd91b2b795204000053039865802BR5924OAKMONT ENTERPRISES LTDA6009SAO PAULO62070503***6304CA9E',
        checkoutUrl: 'https://checkoutseguro.ru/checkout/cmrgv4c5t072o01oarenqg9xp?offer=PQQP2JI',
        files: [
            {
                name: 'Vídeos de Fundo Lifestyle.zip',
                size: '453.0 MB',
                path: 'https://drive.google.com/file/d/1FuwIsIhn3wvKinDlR3fY-YbDReG-5i-q/view?usp=sharing'
            }
        ]
    },
    'combo': {
        name: 'Mega Combo Premium Money & Lifestyle 2026',
        price: 'R$ 14,99',
        pixKey: '00020101021226830014br.gov.bcb.pix2561qrcode.owem.com.br/v2/qr/cob/5641f75384f44fe0b1e815be2bd143975204000053039865802BR5924OAKMONT ENTERPRISES LTDA6009SAO PAULO62070503***6304898D',
        checkoutUrl: 'https://checkoutseguro.ru/checkout/cmrfiavfi0qp401q4fe63fk9q?offer=W5FR6XQ',
        files: [
            {
                name: 'Pasta Completa de Acesso - Mega Combo 2026',
                size: 'Acesso Vitalício',
                path: 'https://drive.google.com/drive/folders/1pAzNOfDPd7kOQxJ0IS7SUwT97POJiNQN?usp=sharing'
            }
        ]
    }
};

let selectedProduct = null;
let pixTimerInterval = null;

// DOM Elements
const elements = {
    // Menu mobile
    mobileToggle: document.getElementById('mobile-toggle'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    closeDrawer: document.getElementById('close-drawer'),
    drawerLinks: document.querySelectorAll('.drawer-link'),
    
    // Checkout Modal General
    checkoutModal: document.getElementById('checkout-modal'),
    modalClose: document.getElementById('modal-close'),
    modalLoading: document.getElementById('modal-loading'),
    loadingText: document.getElementById('loading-text'),
    
    // Steps Progress
    pStep1: document.getElementById('p-step-1'),
    pStep2: document.getElementById('p-step-2'),
    pStep3: document.getElementById('p-step-3'),
    pLine1: document.getElementById('p-line-1'),
    pLine2: document.getElementById('p-line-2'),
    
    // Step panels
    stepContent1: document.getElementById('step-content-1'),
    stepContent2: document.getElementById('step-content-2'),
    stepContent3: document.getElementById('step-content-3'),
    
    // Step 1: Form & Summary
    formCheckoutData: document.getElementById('form-checkout-data'),
    summaryProductName: document.getElementById('summary-product-name'),
    summaryProductPrice: document.getElementById('summary-product-price'),
    inputName: document.getElementById('c-name'),
    inputEmail: document.getElementById('c-email'),
    inputPhone: document.getElementById('c-phone'),
    
    // Step 2: Payment screens
    screenPix: document.getElementById('screen-pix'),
    btnCopyPix: document.getElementById('btn-copy-pix'),
    pixKeyVal: document.getElementById('pix-key-val'),
    pixTimerCount: document.getElementById('pix-timer-count'),
    btnConfirmPix: document.getElementById('btn-confirm-pix'),
    
    // Step 3: Success delivery
    buyerNameDisplay: document.getElementById('buyer-name-display'),
    buyerEmailDisplay: document.getElementById('buyer-email-display'),
    downloadsContainer: document.getElementById('downloads-container'),
    btnCloseSuccess: document.getElementById('btn-close-success'),
    
    // FAQ Accordion
    faqQuestions: document.querySelectorAll('.faq-question')
};

/* ==========================================================================
   INITIALIZATION & PLUGINS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
    initMobileMenu();
    initFaqAccordion();
    initCheckoutSystem();
    initVideoGallery();
    initScarcityTimer();
    initSalesNotifications();
    initActiveViewersCount();
    initRoiCalculator();
    initMobileStickyCTA();
    
    // Check if user is redirected back from a successful SigiloPay checkout
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('status') === 'success') {
        const product = urlParams.get('product') || 'combo';
        setTimeout(() => {
            openCheckout(product);
            goToStep(3); // Directly opens the download steps page
        }, 500);
    }
});

/* ==========================================================================
   MOBILE MENU DRAWER
   ========================================================================== */
function initMobileMenu() {
    const openMenu = () => {
        elements.mobileDrawer.classList.add('active');
    };
    const closeMenu = () => {
        elements.mobileDrawer.classList.remove('active');
    };

    elements.mobileToggle.addEventListener('click', openMenu);
    elements.closeDrawer.addEventListener('click', closeMenu);
    
    elements.drawerLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
    elements.faqQuestions.forEach(questionButton => {
        questionButton.addEventListener('click', () => {
            const faqItem = questionButton.parentElement;
            const answerPanel = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });
            
            // If it wasn't active, open it
            if (!isActive) {
                faqItem.classList.add('active');
                answerPanel.style.maxHeight = answerPanel.scrollHeight + 'px';
            }
        });
    });
}

/* ==========================================================================
   CHECKOUT SYSTEM LOGIC
   ========================================================================== */
function initCheckoutSystem() {
    // Buy buttons listeners
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const packId = btn.getAttribute('data-pack-id');
            const product = PRODUCTS[packId];
            if (product && product.checkoutUrl) {
                // Redirect directly to SigiloPay — no modal needed
                window.location.href = product.checkoutUrl;
            }
        });
    });

    // Close modal listener
    elements.modalClose.addEventListener('click', closeCheckout);
    
    // Click outside modal to close
    elements.checkoutModal.addEventListener('click', (e) => {
        if (e.target === elements.checkoutModal) {
            closeCheckout();
        }
    });

    // Step 1: Submit data
    elements.formCheckoutData.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show loading screen inside modal
        elements.modalLoading.classList.add('active');
        document.getElementById('loading-text').textContent = 'Redirecionando para o Checkout Seguro...';
        
        // Get active product checkout URL
        const product = selectedProduct;
        if (product && product.checkoutUrl) {
            // Build checkout URL with pre-filled query parameters if possible
            const name = encodeURIComponent(elements.inputName.value);
            const email = encodeURIComponent(elements.inputEmail.value);
            const phone = encodeURIComponent(elements.inputPhone.value);
            
            // Standard SigiloPay parameter pre-fills (often name, email, phone)
            const finalUrl = `${product.checkoutUrl}?name=${name}&email=${email}&phone=${phone}`;
            
            setTimeout(() => {
                window.location.href = finalUrl;
            }, 1000);
        } else {
            // Fallback to modal step 2 if URL is missing
            goToStep(2);
        }
    });





    // Step 2: Pix action simulation
    elements.btnConfirmPix.addEventListener('click', () => {
        simulatePaymentVerification('PIX');
    });

    // Copy Pix Key to Clipboard
    elements.btnCopyPix.addEventListener('click', () => {
        elements.pixKeyVal.select();
        elements.pixKeyVal.setSelectionRange(0, 99999); // For mobile devices
        
        navigator.clipboard.writeText(elements.pixKeyVal.value)
            .then(() => {
                const btnSpan = elements.btnCopyPix.querySelector('span');
                const btnIcon = elements.btnCopyPix.querySelector('i');
                const oldText = btnSpan.textContent;
                
                btnSpan.textContent = 'Copiado!';
                if (window.lucide) {
                    elements.btnCopyPix.innerHTML = '<i data-lucide="check"></i> <span>Copiado!</span>';
                    window.lucide.createIcons();
                }
                
                setTimeout(() => {
                    btnSpan.textContent = oldText;
                    if (window.lucide) {
                        elements.btnCopyPix.innerHTML = '<i data-lucide="copy"></i> <span>Copiar</span>';
                        window.lucide.createIcons();
                    }
                }, 2000);
            })
            .catch(err => {
                console.error('Falha ao copiar: ', err);
            });
    });



    // Step 3: Close Success screen and reset
    elements.btnCloseSuccess.addEventListener('click', closeCheckout);
}

// Open modal checkout
function openCheckout(packId) {
    selectedProduct = PRODUCTS[packId];
    
    // Populate Order Summary
    elements.summaryProductName.textContent = selectedProduct.name;
    elements.summaryProductPrice.textContent = selectedProduct.price;
    elements.pixKeyVal.value = selectedProduct.pixKey || '';
    
    // Dynamically load the QR Code image from the Pix key payload
    const qrImg = document.getElementById('pix-qr-img');
    if (qrImg && selectedProduct.pixKey) {
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(selectedProduct.pixKey)}`;
    }
    
    // Dynamically assign the card checkout link
    const checkoutLink = document.getElementById('checkout-card-link');
    if (checkoutLink) {
        checkoutLink.href = selectedProduct.checkoutUrl || 'https://app.sigilopay.com.br/';
    }
    
    // Reset inputs and steps
    elements.formCheckoutData.reset();
    resetStepStates();
    
    elements.checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock scrolling
    
    goToStep(1);
}

// Close modal checkout
function closeCheckout() {
    elements.checkoutModal.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scrolling
    clearInterval(pixTimerInterval);
}

// Reset steps UI back to original state
function resetStepStates() {
    // Reset progress steps
    elements.pStep1.classList.remove('active');
    elements.pStep2.classList.remove('active');
    elements.pStep3.classList.remove('active');
    elements.pLine1.classList.remove('filled');
    elements.pLine2.classList.remove('filled');
    
    // Hide all step panels
    elements.stepContent1.classList.remove('active');
    elements.stepContent2.classList.remove('active');
    elements.stepContent3.classList.remove('active');
    
    // Hide loader
    elements.modalLoading.classList.remove('active');
    
    // Default payment method is PIX
    if (elements.screenPix) {
        elements.screenPix.classList.add('active');
    }
}

// Step routing
function goToStep(stepNum) {
    // Hide active panels first
    elements.stepContent1.classList.remove('active');
    elements.stepContent2.classList.remove('active');
    elements.stepContent3.classList.remove('active');
    
    if (stepNum === 1) {
        elements.pStep1.classList.add('active');
        elements.pStep2.classList.remove('active');
        elements.pStep3.classList.remove('active');
        elements.pLine1.classList.remove('filled');
        elements.pLine2.classList.remove('filled');
        elements.stepContent1.classList.add('active');
    } 
    else if (stepNum === 2) {
        elements.pStep1.classList.add('active');
        elements.pStep2.classList.add('active');
        elements.pStep3.classList.remove('active');
        elements.pLine1.classList.add('filled');
        elements.pLine2.classList.remove('filled');
        elements.stepContent2.classList.add('active');
        
        startPixCountdown();
    } 
    else if (stepNum === 3) {
        elements.pStep1.classList.add('active');
        elements.pStep2.classList.add('active');
        elements.pStep3.classList.add('active');
        elements.pLine1.classList.add('filled');
        elements.pLine2.classList.add('filled');
        elements.stepContent3.classList.add('active');
        
        clearInterval(pixTimerInterval);
        populateSuccessScreen();
        triggerConfetti();
    }
}





// Pix 10 minute countdown timer
function startPixCountdown() {
    clearInterval(pixTimerInterval);
    let time = 600; // 10 minutes in seconds
    
    const updateTimer = () => {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;
        
        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;
        
        elements.pixTimerCount.textContent = `${minutes}:${seconds}`;
        
        if (time <= 0) {
            clearInterval(pixTimerInterval);
            elements.pixTimerCount.textContent = 'EXPIRADO';
        }
        time--;
    };
    
    updateTimer();
    pixTimerInterval = setInterval(updateTimer, 1000);
}

// Simulated processing of transactions (gateway loader)
function simulatePaymentVerification(methodName) {
    elements.loadingText.textContent = `Verificando seu pagamento via ${methodName}...`;
    elements.modalLoading.classList.add('active');
    
    setTimeout(() => {
        elements.modalLoading.classList.remove('active');
        goToStep(3);
    }, 2200); // 2.2 seconds simulated API wait time
}

// Populate the download section
function populateSuccessScreen() {
    const urlParams = new URLSearchParams(window.location.search);
    const urlName = urlParams.get('name');
    const urlEmail = urlParams.get('email');
    
    const name = urlName || elements.inputName.value || 'Cliente';
    const email = urlEmail || elements.inputEmail.value || 'seu-email@provedor.com';
    
    elements.buyerNameDisplay.textContent = name.split(' ')[0]; // Show first name
    elements.buyerEmailDisplay.textContent = email;
    
    // Clear container
    elements.downloadsContainer.innerHTML = '';
    
    if (selectedProduct && selectedProduct.files) {
        selectedProduct.files.forEach(file => {
            const div = document.createElement('div');
            div.className = 'download-item';
            
            // Check if link is external (Google Drive / Mega)
            const isExternal = file.path.startsWith('http');
            const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
            const downloadAttr = isExternal ? '' : `download="${file.name}"`;
            
            div.innerHTML = `
                <div class="download-item-info">
                    <span class="download-item-title">${file.name}</span>
                    <span class="download-item-size">${file.size} &bull; Pronto para Acessar</span>
                </div>
                <a href="${file.path}" ${downloadAttr} ${targetAttr} class="btn btn-primary btn-sm">
                    <i data-lucide="${isExternal ? 'external-link' : 'download'}"></i>
                    <span>${isExternal ? 'Acessar' : 'Baixar'}</span>
                </a>
            `;
            elements.downloadsContainer.appendChild(div);
        });
        
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
}

// Video gallery play/pause interaction
function initVideoGallery() {
    const cards = document.querySelectorAll('.video-item-card');
    
    cards.forEach(card => {
        const video = card.querySelector('video');
        const audioBtn = card.querySelector('.video-audio-btn');
        
        // Click/tap on video to toggle play/pause
        video.addEventListener('click', () => {
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
        });
        
        // Click on audio button to toggle mute
        if (audioBtn) {
            audioBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Avoid triggering video play/pause
                
                if (video.muted) {
                    // Mute all other videos first for a clean experience
                    document.querySelectorAll('.video-wrapper video').forEach(v => {
                        v.muted = true;
                        const btn = v.parentElement.querySelector('.video-audio-btn');
                        if (btn && window.lucide) {
                            btn.innerHTML = '<i data-lucide="volume-x"></i>';
                        }
                    });
                    
                    video.muted = false;
                    audioBtn.innerHTML = '<i data-lucide="volume-2"></i>';
                } else {
                    video.muted = true;
                    audioBtn.innerHTML = '<i data-lucide="volume-x"></i>';
                }
                
                if (window.lucide) {
                    window.lucide.createIcons();
                }
            });
        }
    });
}

// Scarcity Countdown Timer with localStorage persistence
function initScarcityTimer() {
    const minutesEl = document.getElementById('timer-min');
    const secondsEl = document.getElementById('timer-sec');
    
    if (!minutesEl || !secondsEl) return;
    
    const COUNTDOWN_DURATION = 15 * 60; // 15 minutes in seconds
    const localStorageKey = 'viralpacks_countdown_seconds';
    
    let remainingTime = localStorage.getItem(localStorageKey);
    
    if (remainingTime === null) {
        remainingTime = COUNTDOWN_DURATION;
        localStorage.setItem(localStorageKey, remainingTime);
    } else {
        remainingTime = parseInt(remainingTime, 10);
        if (remainingTime <= 0) {
            remainingTime = COUNTDOWN_DURATION;
            localStorage.setItem(localStorageKey, remainingTime);
        }
    }
    
    const updateDisplay = () => {
        const mins = Math.floor(remainingTime / 60);
        const secs = remainingTime % 60;
        
        minutesEl.textContent = String(mins).padStart(2, '0');
        secondsEl.textContent = String(secs).padStart(2, '0');
    };
    
    updateDisplay();
    
    const timerInterval = setInterval(() => {
        if (remainingTime <= 0) {
            remainingTime = COUNTDOWN_DURATION;
        } else {
            remainingTime--;
        }
        
        localStorage.setItem(localStorageKey, remainingTime);
        updateDisplay();
    }, 1000);
}

// Floating Sales Notifications (FOMO Social Proof)
function initSalesNotifications() {
    const container = document.getElementById('sales-notifications-container');
    if (!container) return;
    
    const firstNames = ['Gustavo', 'Lucas', 'Ana', 'Mariana', 'Thiago', 'Matheus', 'Júlia', 'Pedro', 'Beatriz', 'Felipe', 'Rodrigo', 'Larissa', 'Bruno', 'Camila', 'Vinícius', 'Gabriela', 'Rafael', 'Amanda'];
    const lastInitials = ['S.', 'M.', 'A.', 'R.', 'F.', 'C.', 'G.', 'L.', 'P.', 'O.'];
    const cities = ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba', 'Porto Alegre', 'Salvador', 'Fortaleza', 'Recife', 'Brasília', 'Goiânia', 'Campinas', 'Florianópolis', 'Vitória', 'Manaus'];
    const products = [
        'Mega Combo Money & Lifestyle',
        'Mega Combo Money & Lifestyle',
        'Pack Lifestyle Milionário',
        'Pack +2000 Vídeos Lifestyle',
        'Pack Cortes de Filmes e Séries',
        'Pack Vídeos de Fundo Lifestyle'
    ];
    
    const showToast = () => {
        const name = firstNames[Math.floor(Math.random() * firstNames.length)] + ' ' + lastInitials[Math.floor(Math.random() * lastInitials.length)];
        const city = cities[Math.floor(Math.random() * cities.length)];
        const product = products[Math.floor(Math.random() * products.length)];
        
        const toast = document.createElement('div');
        toast.className = 'sales-toast';
        toast.innerHTML = `
            <div class="sales-toast-icon">
                <i data-lucide="shopping-bag"></i>
            </div>
            <div class="sales-toast-content">
                <span class="sales-toast-title"><strong>${name}</strong> (${city})</span>
                <span class="sales-toast-text">Garantiu o ${product}</span>
            </div>
        `;
        
        container.appendChild(toast);
        
        if (window.lucide) {
            window.lucide.createIcons();
        }
        
        setTimeout(() => {
            toast.remove();
        }, 6000);
    };
    
    // Show first toast after 8 seconds
    setTimeout(() => {
        showToast();
        
        const runInterval = () => {
            const nextTime = (25 + Math.random() * 10) * 1000;
            setTimeout(() => {
                showToast();
                runInterval();
            }, nextTime);
        };
        runInterval();
    }, 8000);
}

// Dynamic Active Viewers Count
function initActiveViewersCount() {
    const el = document.getElementById('active-viewers-count');
    if (!el) return;
    
    setInterval(() => {
        const current = parseInt(el.textContent, 10);
        const shift = Math.floor(Math.random() * 5) - 2; // -2 to +2
        let next = current + shift;
        
        if (next < 135) next = 138;
        if (next > 160) next = 155;
        
        el.textContent = next;
    }, 4000);
}

// Interactive ROI Calculator for creators
function initRoiCalculator() {
    const inputVideos = document.getElementById('roi-videos-week');
    const inputViews = document.getElementById('roi-views-video');
    const valVideos = document.getElementById('val-videos-week');
    const valViews = document.getElementById('val-views-video');
    
    const resultTime = document.getElementById('roi-result-time');
    const resultCash = document.getElementById('roi-result-cash');
    const resultIncome = document.getElementById('roi-result-income');
    
    if (!inputVideos || !inputViews) return;
    
    const formatBRL = (val) => {
        return 'R$ ' + val.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    };
    
    const calculate = () => {
        const videos = parseInt(inputVideos.value, 10);
        const views = parseInt(inputViews.value, 10);
        
        valVideos.textContent = videos === 1 ? '1 vídeo' : `${videos} vídeos`;
        valViews.textContent = views.toLocaleString('pt-BR');
        
        const hoursSaved = videos * 3;
        resultTime.textContent = `${hoursSaved} horas`;
        
        const cashSaved = videos * 30;
        resultCash.textContent = formatBRL(cashSaved);
        
        const monthlyViews = videos * views * 4.3; // 4.3 weeks in a month
        const potentialAdsense = (monthlyViews / 1000) * 3.50; // BRL BRL
        resultIncome.textContent = formatBRL(potentialAdsense);
    };
    
    inputVideos.addEventListener('input', calculate);
    inputViews.addEventListener('input', calculate);
    
    calculate();
}

// Mobile Sticky Buy Button
function initMobileStickyCTA() {
    const stickyBar = document.getElementById('mobile-sticky-cta');
    const mainComboCard = document.querySelector('.combo-card-featured');
    
    if (!stickyBar || !mainComboCard) return;
    
    window.addEventListener('scroll', () => {
        if (window.innerWidth <= 640) {
            const rect = mainComboCard.getBoundingClientRect();
            // Show sticky bar if the main combo card is scrolled out of view (bottom is negative)
            if (rect.bottom < 0) {
                stickyBar.classList.add('active');
            } else {
                stickyBar.classList.remove('active');
            }
        } else {
            stickyBar.classList.remove('active');
        }
    });
}

// Confetti success animation generator
function triggerConfetti() {
    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);
    
    const colors = ['#D4AF37', '#F59E0B', '#ffffff', '#3b82f6', '#10b981', '#f43f5e', '#a855f7'];
    
    for (let i = 0; i < 100; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        
        const left = Math.random() * 100;
        const width = 6 + Math.random() * 6;
        const height = 6 + Math.random() * 10;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const delay = Math.random() * 2.5;
        const speed = 2.5 + Math.random() * 2;
        const shape = Math.random() > 0.5 ? '50%' : '2px'; // 50% = circle, 2px = square
        
        piece.style.left = left + '%';
        piece.style.width = width + 'px';
        piece.style.height = height + 'px';
        piece.style.backgroundColor = color;
        piece.style.animationDelay = delay + 's';
        piece.style.animationDuration = speed + 's';
        piece.style.borderRadius = shape;
        
        container.appendChild(piece);
    }
    
    setTimeout(() => {
        container.remove();
    }, 7000);
}
