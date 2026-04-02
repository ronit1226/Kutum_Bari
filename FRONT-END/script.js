document.addEventListener("DOMContentLoaded", () => {

  /* ================= NAV TOGGLE ================= */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }

  /* ================= DISH SLIDER ================= */
  const dishes = document.querySelectorAll(".dish");
  if (dishes.length === 0) return;

  let current = 0;

  function updateSlider() {
    dishes.forEach((d, i) => {
      d.classList.remove("main", "left", "right");

      if (i === current) d.classList.add("main");
      else if (i === (current + 1) % dishes.length) d.classList.add("right");
      else d.classList.add("left");
    });
  }

  /* ================= REVIEWS DATA ================= */
  const reviews = [
    {
      text: "Best Bengali food ever 🔥",
      name: "Rahul Sharma",
      stars: "⭐⭐⭐⭐⭐"
    },
    {
      text: "Authentic taste, loved it ❤️",
      name: "Priya Das",
      stars: "⭐⭐⭐⭐⭐"
    },
    {
      text: "Feels like home food 😍",
      name: "Amit Roy",
      stars: "⭐⭐⭐⭐⭐"
    }
  ];

  const reviewText = document.querySelector(".review-text");
  const reviewName = document.querySelector(".review-name");
  const reviewStars = document.querySelector(".review-stars");

  function updateReview() {
    if (!reviewText) return;

    // fade out
    reviewText.style.opacity = 0;

    setTimeout(() => {
      reviewText.textContent = reviews[current].text;
      reviewName.textContent = reviews[current].name;
      reviewStars.textContent = reviews[current].stars;

      // fade in
      reviewText.style.opacity = 1;
    }, 200);
  }

  /* ================= INIT ================= */
  updateSlider();
  updateReview();

  /* ================= LOOP ================= */
  setInterval(() => {
    current = (current + 1) % dishes.length;

    updateSlider();
    updateReview();

  }, 3000);


  /* ================= 3D INTERACTION ================= */
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  const scene = document.querySelector(".scene");

  document.addEventListener("mousemove", (e) => {
    targetX = (window.innerWidth / 2 - e.clientX) / 30;
    targetY = (window.innerHeight / 2 - e.clientY) / 30;
  });

  function animateScene() {
    if (!scene) return;

    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;

    scene.style.transform = `rotateY(${currentX}deg) rotateX(${currentY}deg)`;

    requestAnimationFrame(animateScene);
  }

  animateScene();

  /* ================= IDLE MOTION ================= */
  let t = 0;

  setInterval(() => {
    t += 0.03;

    targetX += Math.sin(t) * 0.2;
    targetY += Math.cos(t) * 0.2;

  }, 60);

});

const card = document.querySelector('.glass-card');

if (card) {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--x', x + 'px');
    card.style.setProperty('--y', y + 'px');
  });
}


// menu js
const menuData = [
  { name: "Kacchi Chicken Biryani", price: "₹220", category: "biryani", img: "images/chicken_biriyani.png" },
  { name: "Mutton Biryani", price: "₹180 – ₹280", category: "biryani", img: "images/mutton_biri.jpg" },
  { name: "Kacchi Egg Biryani", price: "₹160", category: "biryani", img: "images/egg.jpg" },
  { name: "Kacchi Aloo Biryani", price: "₹140", category: "biryani", img: "images/aluu.jpg" },

  { name: "Egg Fried Rice", price: "₹135", category: "rice", img: "images/egg_fried_rice.jpg" },
  { name: "Jeera Rice", price: "₹120", category: "rice", img: "images/jeer_rice.jpg" },

  { name: "Mutton Kosha (4 Pieces)", price: "₹360 – ₹435", category: "main", img: "images/mutton-kosha.jpg" },
  { name: "Chicken Tadka", price: "₹125", category: "main", img: "images/chicken_tadka.jpg" },
  { name: "Paneer Butter Masala", price: "₹195 – ₹255", category: "main", img: "images/panner_butter.jpg" },
  { name: "Chicken Chaap", price: "₹170", category: "main", img: "images/chicken_chap.jpg" },
  { name: "Lachha Paratha", price: "₹25", category: "main", img: "images/laccha_paratha.jpg" },

  { name: "Double Chicken Egg Roll", price: "₹130", category: "rolls", img: "images/Double_chicken_egg_roll.jpg" },
  { name: "Paneer Roll", price: "₹100", category: "rolls", img: "images/paneer_roll.jpg" },
  { name: "Double Egg Roll", price: "₹80", category: "rolls", img: "images/Double_egg_roll.jpg" },
  { name: "Extra Salad", price: "₹20", category: "rolls", img: "images/salad.jpg" },
];

const container = document.querySelector(".menu-container");
const filterButtons = document.querySelectorAll(".menu-filters button");


// render menu
function renderMenu(filter = "all") {
  container.innerHTML = "";

  const filtered = filter === "all"
    ? menuData
    : menuData.filter(item => item.category === filter);

  filtered.forEach((item, index) => {
    const card = document.createElement("div");
    card.classList.add("menu-card");

    card.style.opacity = 0;
    card.style.transform = "translateY(40px)";

    card.innerHTML = `
  <div style="position:relative;">
    ${index === 0 ? '<span class="badge">🔥 Chef Special</span>' : ''}
    
    <img src="${item.img}" alt="${item.name}">
    <div class="img-overlay"></div>
  </div>

  <h3>${item.name}</h3>
  <p>Authentic Bengali Taste</p>
  <div class="price">${item.price}</div>
`;

    container.appendChild(card);

    // stagger animation
    setTimeout(() => {
      card.style.transition = "0.6s ease";
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }, index * 120);
  });
}

const revealElements = document.querySelectorAll('.menu-card');

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;

  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < trigger) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

// filter click
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    btn.classList.add("active");

    renderMenu(btn.dataset.filter);
  });
});

// init
renderMenu();


// responsive
document.querySelectorAll(".menu-card").forEach(card => {
  card.addEventListener("touchstart", () => {
    card.style.transform = "scale(0.97)";
  });

  card.addEventListener("touchend", () => {
    card.style.transform = "";
  });
});







/* ================= REVIEWS FINAL SYSTEM ================= */

const track = document.querySelector(".reviews-track");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

/* -------- REAL REVIEWS DATA -------- */
const reviewsData = [
  {
    text: "Best service in Kolkata. Excellent food and super friendly staff. Ate here every day!",
    name: "Mladen Bastajić",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    text: "Food quality very good and service also excellent. Staff very friendly.",
    name: "Md Ershad Ullah",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    text: "Food is amazing and especially biryani ❤️ Best at this price segment!",
    name: "Chanchal Sagar",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    text: "Absolutely delicious meal! Service was friendly and fast 👍",
    name: "Sushri Adhikary",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    text: "Very good behavior. Food quality & quantity 👌 Affordable price ❤️",
    name: "Susankar Chakraborty",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    text: "Delicious food and quantity is very good 😍",
    name: "Suchismita Pahari",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    text: "Nice food & also budget friendly. Great experience!",
    name: "Ohindri Baidya",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    text: "Excellent food quality and service. Highly recommended!",
    name: "Biswajit Dutta",
    stars: "⭐⭐⭐⭐⭐"
  }
];

let currentIndex = 0;
let autoSlide;


/* -------- CREATE CARDS -------- */
function createReviews() {
  if (!track) return;

  track.innerHTML = "";

  reviewsData.forEach((review) => {
    const card = document.createElement("div");
    card.className = "review-card";

    card.innerHTML = `
      <p>"${review.text}"</p>
      <h4>${review.name}</h4>
      <span>${review.stars}</span>
    `;

    track.appendChild(card);
  });

  updateSlider();
  enable3DEffect(); // 🔥 IMPORTANT (fix)
}


/* -------- SLIDER UPDATE -------- */
function updateSlider() {
  const cards = document.querySelectorAll(".review-card");

  cards.forEach((card, index) => {
    card.classList.remove("active", "side");

    if (index === currentIndex) {
      card.classList.add("active");
    } else {
      card.classList.add("side");
    }
  });

  const card = document.querySelector(".review-card");

  if (!card) return;

  const cardWidth = card.offsetWidth + 30; // card + gap
  const offset = currentIndex * cardWidth;

  // center card dynamically
  const centerOffset = card.offsetWidth / 2;

  track.style.transform = `translateX(calc(50% - ${offset}px - ${centerOffset}px))`;
}


/* -------- NEXT / PREV -------- */
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviewsData.length;
  updateSlider();
}

function prevSlide() {
  currentIndex =
    (currentIndex - 1 + reviewsData.length) % reviewsData.length;
  updateSlider();
}


/* -------- BUTTON CLICK -------- */
if (nextBtn && prevBtn) {
  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);
}


/* -------- AUTO SLIDE -------- */
function startAutoSlide() {
  autoSlide = setInterval(nextSlide, 3500);
}

function stopAutoSlide() {
  clearInterval(autoSlide);
}


/* -------- HOVER PAUSE -------- */
if (track) {
  track.addEventListener("mouseenter", stopAutoSlide);
  track.addEventListener("mouseleave", startAutoSlide);
}


/* -------- MOBILE SWIPE -------- */
let startX = 0;

if (track) {
  track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener("touchend", (e) => {
    let endX = e.changedTouches[0].clientX;

    if (startX - endX > 50) nextSlide();
    else if (endX - startX > 50) prevSlide();
  });
}


/* -------- 3D EFFECT (FIXED) -------- */
function enable3DEffect() {
  const cards = document.querySelectorAll(".review-card");

  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = -(y - centerY) / 15;
      const rotateY = (x - centerX) / 15;

      card.style.transform = `
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.05)
      `;

      card.style.setProperty("--x", x + "px");
      card.style.setProperty("--y", y + "px");
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}


/* -------- INIT -------- */
createReviews();
startAutoSlide();
/* ================= PARTICLES FINAL FIX ================= */

window.addEventListener("load", () => {

  const canvas = document.getElementById("particles");
  const section = document.querySelector(".reviews");

  if (!canvas || !section) return;

  const ctx = canvas.getContext("2d");

  let particlesArray = [];

  function setCanvasSize() {
    canvas.width = section.offsetWidth;
    canvas.height = section.offsetHeight;
  }

  setCanvasSize();

  window.addEventListener("resize", setCanvasSize);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;

      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // wrap around edges
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.fillStyle = "rgba(255, 200, 100, 0.7)";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function init() {
    particlesArray = [];
    for (let i = 0; i < 60; i++) {
      particlesArray.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesArray.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  init();
  animate();

});

const section = document.querySelector(".location");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.85;
  const top = section.getBoundingClientRect().top;

  if (top < trigger) {
    section.classList.add("show");
  }
});
