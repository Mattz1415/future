// News Data
const newsData = [
    {
        id: 1,
        title: "Quantum Computing Mencapai Terobosan Baru: 1000 Qubit Tercapai!",
        excerpt: "Para ilmuwan berhasil mengembangkan quantum computer dengan kapasitas 1000 qubit, membuka era baru komputasi...",
        category: "tech",
        image: "https://picsum.photos/seed/quantum1/400/300.jpg",
        time: "2 jam yang lalu",
        views: "15.2K"
    },
    {
        id: 2,
        title: "AI GPT-5 Dirilis dengan Kemampuan Superhuman",
        excerpt: "OpenAI meluncurkan model AI terbaru yang diklaim memiliki kemampuan melebihi manusia dalam berbagai tugas...",
        category: "ai",
        image: "https://picsum.photos/seed/gpt5/400/300.jpg",
        time: "1 jam yang lalu",
        views: "23.5K"
    },
    {
        id: 3,
        title: "Misi Mars 2024: Koloni Pertama Berhasil Dibangun",
        excerpt: "SpaceX berhasil mendirikan habitat pertama di Mars, menandai awal kolonisasi planet merah...",
        category: "space",
        image: "https://picsum.photos/seed/mars1/400/300.jpg",
        time: "3 jam yang lalu",
        views: "45.8K"
    },
    {
        id: 4,
        title: "Neuralink Mulai Uji Coba pada Manusia",
        excerpt: "Implan otak Neuralink mulai diuji coba pada pasien manusia, menjanjikan revolusi medis...",
        category: "tech",
        image: "https://picsum.photos/seed/neuralink/400/300.jpg",
        time: "5 jam yang lalu",
        views: "18.9K"
    },
    {
        id: 5,
        title: "Penemuan Partikel Baru di CERN",
        excerpt: "Fisikawan di CERN mengumumkan penemuan partikel baru yang bisa mengubah pemahaman kita tentang alam semesta...",
        category: "science",
        image: "https://picsum.photos/seed/cern1/400/300.jpg",
        time: "6 jam yang lalu",
        views: "12.3K"
    },
    {
        id: 6,
        title: "PlayStation 6 Diumumkan dengan Grafis Ray Tracing Real-time",
        excerpt: "Sony resmi mengumumkan PlayStation 6 dengan teknologi grafis terdepan dan kemampuan AI canggih...",
        category: "gaming",
        image: "https://picsum.photos/seed/ps6/400/300.jpg",
        time: "8 jam yang lalu",
        views: "67.2K"
    },
    {
        id: 7,
        title: "Fusi Nuklir Komersial Pertama Beroperasi",
        excerpt: "Reaktor fusi nuklir komersial pertama di dunia mulai beroperasi, menjanjikan energi bersih tak terbatas...",
        category: "science",
        image: "https://picsum.photos/seed/fusion/400/300.jpg",
        time: "10 jam yang lalu",
        views: "34.6K"
    },
    {
        id: 8,
        title: "Metaverse Baru dengan Realitas Holografik",
        excerpt: "Perusahaan teknologi meluncurkan metaverse baru dengan teknologi hologram yang realistis...",
        category: "tech",
        image: "https://picsum.photos/seed/metaverse/400/300.jpg",
        time: "12 jam yang lalu",
        views: "28.4K"
    },
    {
        id: 9,
        title: "Teleskop Luar Angkasa Temukan Planet Mirip Bumi",
        excerpt: "Teleskop James Webb berhasil menemukan planet baru di luar tata surya yang memiliki kondisi mirip Bumi...",
        category: "space",
        image: "https://picsum.photos/seed/exoplanet/400/300.jpg",
        time: "1 hari yang lalu",
        views: "52.1K"
    }
];

// Trending Topics
const trendingTopics = [
    { name: "Quantum Computing", icon: "fas fa-atom", count: "125K" },
    { name: "AI Revolution", icon: "fas fa-robot", count: "98K" },
    { name: "Space Exploration", icon: "fas fa-rocket", count: "87K" },
    { name: "Metaverse", icon: "fas fa-vr-cardboard", count: "76K" },
    { name: "Neural Interface", icon: "fas fa-brain", count: "65K" },
    { name: "Clean Energy", icon: "fas fa-solar-panel", count: "54K" }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateClock();
    setInterval(updateClock, 1000);
    
    renderTrendingTopics();
    renderNews(newsData);
    
    // Event Listeners
    document.getElementById('menuToggle').addEventListener('click', toggleMobileMenu);
    document.getElementById('closeMenu').addEventListener('click', toggleMobileMenu);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('categoryFilter').addEventListener('change', handleCategoryFilter);
    document.getElementById('loadMoreBtn').addEventListener('click', loadMoreNews);
    document.getElementById('newsletterForm').addEventListener('submit', handleNewsletterSubmit);
    
    // Add animation to news cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.news-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});

// Clock Update
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    });
    const dateString = now.toLocaleDateString('id-ID', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
    });
    document.getElementById('clock').textContent = `${dateString} | ${timeString}`;
}

// Render Trending Topics
function renderTrendingTopics() {
    const container = document.getElementById('trendingTopics');
    container.innerHTML = trendingTopics.map(topic => `
        <div class="trending-topic">
            <i class="${topic.icon}"></i>
            <span>${topic.name}</span>
            <span class="ml-2 text-cyan-400">${topic.count}</span>
        </div>
    `).join('');
}

// Render News
function renderNews(news) {
    const container = document.getElementById('newsGrid');
    container.innerHTML = news.map(article => `
        <article class="news-card cursor-pointer" data-category="${article.category}">
            <div class="relative overflow-hidden">
                <img src="${article.image}" alt="${article.title}" class="w-full h-48 object-cover">
                <div class="absolute top-4 left-4">
                    <span class="news-card-category category-${article.category}">
                        ${getCategoryName(article.category)}
                    </span>
                </div>
            </div>
            <div class="news-card-content">
                <h3 class="font-bold text-lg mb-2 hover:text-cyan-400 transition-colors duration-300">
                    ${article.title}
                </h3>
                <p class="text-gray-400 text-sm mb-4">${article.excerpt}</p>
                <div class="flex items-center justify-between text-xs text-gray-500">
                    <span><i class="far fa-clock mr-1"></i>${article.time}</span>
                    <span><i class="far fa-eye mr-1"></i>${article.views} views</span>
                </div>
            </div>
        </article>
    `).join('');
}

// Get Category Name
function getCategoryName(category) {
    const categoryNames = {
        tech: 'Teknologi',
        science: 'Sains',
        ai: 'AI',
        space: 'Ruang Angkasa',
        gaming: 'Gaming'
    };
    return categoryNames[category] || category;
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
}

// Handle Search
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredNews = newsData.filter(article => 
        article.title.toLowerCase().includes(searchTerm) ||
        article.excerpt.toLowerCase().includes(searchTerm)
    );
    renderNews(filteredNews);
}

// Handle Category Filter
function handleCategoryFilter(e) {
    const category = e.target.value;
    const filteredNews = category 
        ? newsData.filter(article => article.category === category)
        : newsData;
    renderNews(filteredNews);
}

// Load More News
function loadMoreNews() {
    const btn = document.getElementById('loadMoreBtn');
    btn.innerHTML = '<span class="loading"></span> Memuat...';
    btn.disabled = true;
    
    setTimeout(() => {
        // Simulate loading more news
        const moreNews = newsData.map(article => ({
            ...article,
            id: article.id + newsData.length,
            title: `${article.title} - Update`,
            time: `${Math.floor(Math.random() * 24)} jam yang lalu`
        }));
        
        const currentNews = [...document.querySelectorAll('.news-card')].length;
        const newsToAdd = moreNews.slice(0, 3);
        
        const container = document.getElementById('newsGrid');
        newsToAdd.forEach(article => {
            const newsElement = document.createElement('article');
            newsElement.className = 'news-card cursor-pointer';
            newsElement.setAttribute('data-category', article.category);
            newsElement.innerHTML = `
                <div class="relative overflow-hidden">
                    <img src="${article.image}" alt="${article.title}" class="w-full h-48 object-cover">
                    <div class="absolute top-4 left-4">
                        <span class="news-card-category category-${article.category}">
                            ${getCategoryName(article.category)}
                        </span>
                    </div>
                </div>
                <div class="news-card-content">
                    <h3 class="font-bold text-lg mb-2 hover:text-cyan-400 transition-colors duration-300">
                        ${article.title}
                    </h3>
                    <p class="text-gray-400 text-sm mb-4">${article.excerpt}</p>
                    <div class="flex items-center justify-between text-xs text-gray-500">
                        <span><i class="far fa-clock mr-1"></i>${article.time}</span>
                        <span><i class="far fa-eye mr-1"></i>${article.views} views</span>
                    </div>
                </div>
            `;
            container.appendChild(newsElement);
        });
        
        btn.innerHTML = 'Muat Lebih Banyak';
        btn.disabled = false;
    }, 1000);
}

// Handle Newsletter Submit
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Show notification
    showNotification(`Terima kasih! Email ${email} telah terdaftar.`);
    
    // Reset form
    e.target.reset();
}

// Show Notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    notificationText.textContent = message;
    notification.classList.remove('translate-y-full');
    
    setTimeout(() => {
        notification.classList.add('translate-y-full');
    }, 3000);
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('section');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});