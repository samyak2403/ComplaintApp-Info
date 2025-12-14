// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Screenshot Carousels
function initCarousel(carouselId, dotsId) {
    const carousel = document.getElementById(carouselId);
    const dotsContainer = document.getElementById(dotsId);
    
    if (!carousel || !dotsContainer) return;
    
    const images = carousel.querySelectorAll('img');
    let currentIndex = 0;
    
    // Create dots
    images.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.dot');
    
    function goToSlide(index) {
        images[currentIndex].classList.remove('active');
        dots[currentIndex].classList.remove('active');
        currentIndex = index;
        images[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    }
    
    function nextSlide() {
        const nextIndex = (currentIndex + 1) % images.length;
        goToSlide(nextIndex);
    }
    
    // Auto-advance carousel
    setInterval(nextSlide, 3000);
}

// Initialize carousels
initCarousel('studentCarousel', 'studentDots');
initCarousel('teacherCarousel', 'teacherDots');

// Modal Functions
function openModal(imageSrc, caption) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    
    modal.classList.add('active');
    modalImg.src = imageSrc;
    modalCaption.textContent = caption;
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Close modal when clicking outside the image
document.getElementById('imageModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeModal();
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .portal-feature, .screenshot-item, .tech-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// GitHub Release Auto-Detection
// IMPORTANT: Replace 'YOUR_GITHUB_USERNAME' and 'YOUR_REPO_NAME' with your actual GitHub details
const GITHUB_USERNAME = 'samyak2403'; // Your GitHub username
const GITHUB_REPO = 'ComplaintApp2'; // Your repository name

async function fetchLatestRelease() {
    try {
        const response = await fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${GITHUB_REPO}/releases/latest`);
        
        if (!response.ok) {
            console.log('No releases found or repository is private');
            return null;
        }
        
        const release = await response.json();
        
        // Find APK file in assets
        const apkAsset = release.assets.find(asset => 
            asset.name.endsWith('.apk')
        );
        
        if (apkAsset) {
            return {
                version: release.tag_name,
                name: release.name,
                downloadUrl: apkAsset.browser_download_url,
                fileName: apkAsset.name,
                size: (apkAsset.size / (1024 * 1024)).toFixed(2) + ' MB',
                publishedAt: new Date(release.published_at).toLocaleDateString()
            };
        }
        
        return null;
    } catch (error) {
        console.error('Error fetching release:', error);
        return null;
    }
}

// Update download buttons with latest release info
async function updateDownloadButtons() {
    const apkButton = document.getElementById('apk-download-btn');
    const downloadNote = document.getElementById('download-note');
    const releaseInfoDiv = document.getElementById('release-info');
    
    if (apkButton) {
        apkButton.classList.add('loading');
    }
    
    const releaseInfo = await fetchLatestRelease();
    
    if (apkButton) {
        apkButton.classList.remove('loading');
    }
    
    if (releaseInfo && apkButton) {
        // Update APK download button
        apkButton.href = releaseInfo.downloadUrl;
        apkButton.setAttribute('download', releaseInfo.fileName);
        
        // Update button text to show version
        const buttonText = apkButton.querySelector('div');
        if (buttonText) {
            buttonText.innerHTML = `
                <span class="small">Download APK (${releaseInfo.version})</span>
                <span class="large">${releaseInfo.size}</span>
            `;
        }
        
        // Add tooltip with release info
        apkButton.title = `Version: ${releaseInfo.version}\nReleased: ${releaseInfo.publishedAt}\nFile: ${releaseInfo.fileName}`;
        
        // Show release badges
        if (releaseInfoDiv) {
            releaseInfoDiv.innerHTML = `
                <span class="release-badge"><i class="fas fa-tag"></i> ${releaseInfo.version}</span>
                <span class="release-badge"><i class="fas fa-calendar"></i> ${releaseInfo.publishedAt}</span>
                <span class="release-badge"><i class="fas fa-download"></i> ${releaseInfo.size}</span>
            `;
        }
        
        // Update download note
        if (downloadNote) {
            downloadNote.classList.add('success');
            downloadNote.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>Latest version ${releaseInfo.version} available for download</span>
            `;
        }
        
        console.log('Latest release found:', releaseInfo);
    } else {
        // No release found
        if (downloadNote) {
            downloadNote.classList.add('error');
            downloadNote.innerHTML = `
                <i class="fas fa-exclamation-circle"></i>
                <span>Configure GitHub username in script.js to enable auto-download</span>
            `;
        }
        console.log('No APK release found. Update GITHUB_USERNAME and GITHUB_REPO in script.js');
    }
}

// Call on page load
updateDownloadButtons();

console.log('ComplaintApp Website Loaded Successfully!');