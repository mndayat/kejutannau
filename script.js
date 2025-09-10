// Array pesan penyemangat tambahan
const encouragingMessages = [
    "💪 Kamu adalah pahlawan dalam hidupku! Terus semangat ya!",
    "⭐ Setiap hari kamu berjuang adalah hari yang membuatku bangga!",
    "💝 Aku percaya kamu bisa melewati semua tantangan ini!",
    "🌈 Masa depan cerah menanti, dan aku akan selalu ada di sampingmu!",
    "🌸 Kamu seperti bunga yang mekar di musim semi - indah dan penuh harapan!",
    "💖 Cinta dan dukunganku selalu mengalir untukmu!",
    "🌟 Kamu adalah bintang paling terang di langit malamku!",
    "🌺 Setiap usaha yang kamu lakukan adalah langkah menuju kesuksesan!",
    "💕 Aku bangga menjadi pacarmu yang hebat dan pantang menyerah!",
    "🌻 Seperti matahari yang selalu terbit, semangatmu akan membawa kemenangan!",
    "🌷 Kamu adalah inspirasi terbesar dalam hidupku!",
    "💐 Setiap tugas yang kamu selesaikan adalah bukti kekuatanmu!",
    "🌿 Aku tahu kamu lelah, tapi ingatlah bahwa kamu tidak sendirian!",
    "🌱 Pertumbuhan membutuhkan perjuangan, dan kamu melakukannya dengan luar biasa!",
    "🌾 Hasil yang baik akan datang kepada mereka yang berusaha keras seperti kamu!"
];

// Array emoji bunga untuk animasi
const flowerEmojis = ['🌸', '🌺', '🌻', '🌷', '🌹', '🌼', '🌿', '🌱', '🌾', '🌵', '🌴', '🌲', '🌳', '🌴', '🌰', '🌰', '🌰'];

// Fungsi untuk menampilkan pesan acak
function showRandomMessage() {
    const randomMessage = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
    
    // Buat elemen popup
    const popup = document.createElement('div');
    popup.className = 'message-popup';
    popup.innerHTML = `
        <div class="popup-content">
            <h3>💕 Pesan Khusus untuk Kamu 💕</h3>
            <p>${randomMessage}</p>
            <button onclick="closePopup(this)" class="close-btn">💖 Terima Kasih! 💖</button>
        </div>
    `;
    
    // Tambahkan styling untuk popup
    popup.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        animation: fadeIn 0.5s ease-out;
    `;
    
    // Tambahkan styling untuk konten popup
    const style = document.createElement('style');
    style.textContent = `
        .popup-content {
            background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            max-width: 500px;
            margin: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: popupSlideIn 0.5s ease-out;
        }
        
        .popup-content h3 {
            font-family: 'Dancing Script', cursive;
            font-size: 2rem;
            color: #d63384;
            margin-bottom: 20px;
        }
        
        .popup-content p {
            font-size: 1.2rem;
            color: #555;
            line-height: 1.6;
            margin-bottom: 30px;
        }
        
        .close-btn {
            background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
            color: white;
            border: none;
            padding: 12px 25px;
            font-size: 1.1rem;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-family: 'Poppins', sans-serif;
        }
        
        .close-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(255, 107, 107, 0.4);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes popupSlideIn {
            from { 
                opacity: 0;
                transform: scale(0.8) translateY(-50px);
            }
            to { 
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(popup);
    
    // Tambahkan efek partikel bunga
    createFlowerParticles();
}

// Fungsi untuk menutup popup
function closePopup(button) {
    const popup = button.closest('.message-popup');
    popup.style.animation = 'fadeOut 0.3s ease-out forwards';
    setTimeout(() => {
        popup.remove();
    }, 300);
}

// Tambahkan CSS untuk animasi fadeOut
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(fadeOutStyle);

// Fungsi untuk membuat partikel bunga
function createFlowerParticles() {
    const container = document.querySelector('.flowers-container');
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.innerHTML = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
            particle.style.cssText = `
                position: absolute;
                font-size: 1.5rem;
                left: ${Math.random() * 100}%;
                top: -50px;
                animation: fallDown 3s linear forwards;
                pointer-events: none;
                z-index: 999;
            `;
            
            container.appendChild(particle);
            
            // Hapus partikel setelah animasi selesai
            setTimeout(() => {
                particle.remove();
            }, 3000);
        }, i * 100);
    }
}

// Tambahkan CSS untuk animasi partikel jatuh
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes fallDown {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Fungsi untuk membuat bunga bergerak tambahan
function createFloatingFlowers() {
    const container = document.querySelector('.flowers-container');
    
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance setiap interval
            const flower = document.createElement('div');
            flower.innerHTML = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
            flower.style.cssText = `
                position: absolute;
                font-size: 1.8rem;
                left: ${Math.random() * 100}%;
                top: 100vh;
                animation: floatUp 8s linear forwards;
                pointer-events: none;
                z-index: 1;
                opacity: 0.7;
            `;
            
            container.appendChild(flower);
            
            // Hapus bunga setelah animasi selesai
            setTimeout(() => {
                flower.remove();
            }, 8000);
        }
    }, 2000);
}

// Tambahkan CSS untuk animasi bunga naik
const floatUpStyle = document.createElement('style');
floatUpStyle.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.7;
        }
        50% {
            transform: translateY(-50vh) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatUpStyle);

// Fungsi untuk efek hover pada bunga
function addFlowerHoverEffects() {
    const flowers = document.querySelectorAll('.flower');
    
    flowers.forEach(flower => {
        flower.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.3) rotate(360deg)';
            this.style.transition = 'all 0.5s ease';
            this.style.filter = 'drop-shadow(0 0 20px rgba(255, 182, 193, 0.8))';
        });
        
        flower.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.filter = 'drop-shadow(0 0 10px rgba(255, 182, 193, 0.5))';
        });
    });
}

// Fungsi untuk efek klik pada tombol
function addButtonClickEffect() {
    const button = document.querySelector('.encourage-btn');
    
    button.addEventListener('click', function() {
        // Tambahkan efek ripple
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Tambahkan CSS untuk efek ripple
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Fungsi untuk animasi teks bergerak
function animateText() {
    const title = document.querySelector('.main-title');
    const letters = title.textContent.split('');
    title.innerHTML = '';
    
    letters.forEach((letter, index) => {
        const span = document.createElement('span');
        span.textContent = letter;
        span.style.cssText = `
            display: inline-block;
            animation: letterBounce 2s ease-in-out infinite;
            animation-delay: ${index * 0.1}s;
        `;
        title.appendChild(span);
    });
}

// Tambahkan CSS untuk animasi huruf
const letterStyle = document.createElement('style');
letterStyle.textContent = `
    @keyframes letterBounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
`;
document.head.appendChild(letterStyle);

// Inisialisasi semua fungsi ketika halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Mulai animasi bunga mengambang
    createFloatingFlowers();
    
    // Tambahkan efek hover pada bunga
    addFlowerHoverEffects();
    
    // Tambahkan efek klik pada tombol
    addButtonClickEffect();
    
    // Animasi teks
    animateText();
    
    // Tambahkan efek scroll parallax
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const flowers = document.querySelectorAll('.flower');
        
        flowers.forEach((flower, index) => {
            const speed = 0.5 + (index * 0.1);
            flower.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Tambahkan efek konfeti saat halaman dimuat
    setTimeout(() => {
        createFlowerParticles();
    }, 1000);
});

// Fungsi untuk menampilkan notifikasi
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        animation: slideInRight 0.5s ease-out;
        font-family: 'Poppins', sans-serif;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out forwards';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Tambahkan CSS untuk animasi notifikasi
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Tampilkan notifikasi selamat datang
setTimeout(() => {
    showNotification('💕 Selamat datang di website cinta! 💕');
}, 2000);
