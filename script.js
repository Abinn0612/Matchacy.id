// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Auto Sliding Hero Banner Showcase (Smooth Fade)
const productsData = [
  {
    image: 'latte.jpg',
    title: 'Latte-Cy',
    description: 'Matcha Coated in Creamy Milk',
    badge: 'Best Seller'
  },
  {
    image: 'strawberry.jpg',
    title: 'Strawberry-Cy',
    description: 'A Delicate Fusion of Berry & Green',
    badge: 'Highly Requested'
  },
  {
    image: 'blueberry.jpg',
    title: 'Blueberry-Cy',
    description: 'The Bold Elegance of Blueberry',
    badge: 'Staff Favorite'
  },
  {
    image: 'mango.jpg',
    title: 'Mango-Cy',
    description: 'A Tropical Burst of Sunshine',
    badge: 'Fresh Choice'
  }
];

let currentSlide = 0;
const slideImg = document.getElementById('heroSlide');
const slideTitle = document.getElementById('slideTitle');
const slideDesc = document.getElementById('slideDesc');
const slideBadge = document.getElementById('slideBadge');

function updateSlide() {
  slideImg.classList.remove('fade');
  void slideImg.offsetWidth; // Trigger reflow
  slideImg.classList.add('fade');
  
  slideImg.src = productsData[currentSlide].image;
  slideTitle.innerText = productsData[currentSlide].title;
  slideDesc.innerText = productsData[currentSlide].description;
  slideBadge.innerText = productsData[currentSlide].badge;

  currentSlide = (currentSlide + 1) % productsData.length;
}

// Ganti slide secara otomatis setiap 5 detik
setInterval(updateSlide, 5000);


// WhatsApp Feedback Form Handler
const waForm = document.getElementById('waForm');

waForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('clientName').value;
  const message = document.getElementById('clientMessage').value;
  const waNum = "6289526162631"; 
  
  const textPayload = `Halo Matchacy! 🍵\n\nSaya *${name}* ingin menyampaikan kritik/saran:\n\n"${message}"\n\n_Kritik & saran dikirim langsung dari Website Matchacy._`;
  const waURL = `https://wa.me/${waNum}?text=${encodeURIComponent(textPayload)}`;
  
  window.open(waURL, '_blank');
});


// Premium Smooth Scroll & Smooth Reveal Effect (Fore Style)
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;
  const revealPoint = 150;

  reveals.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - revealPoint) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll); // Trigger on load