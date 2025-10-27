// === GET ELEMENTS ===
const mainSection = document.getElementById("mainSection");
const jobsSection = document.getElementById("jobsSection");
const companiesSection = document.getElementById("companiesSection");
const aboutSection = document.getElementById("aboutSection");
const jobList = document.getElementById("jobList");
const loginSection = document.getElementById("loginSection");

// === NAVBAR LINKS ===
document.getElementById("homeLink").addEventListener("click", () => showSection(mainSection));
document.getElementById("jobsLink").addEventListener("click", () => {
  showSection(jobsSection);
  fetchJobsFromAPI("developer", "Philippines");
});
document.getElementById("companiesLink").addEventListener("click", () => showSection(companiesSection));
document.getElementById("aboutLink").addEventListener("click", () => showSection(aboutSection));
document.getElementById("loginBtn").addEventListener("click", () => {
  loginSection.style.display = "flex";
  setTimeout(() => loginSection.classList.add("visible"), 50);
});

// === SHOW/HIDE SECTIONS ===
function showSection(section) {
  const allSections = [mainSection, jobsSection, companiesSection, aboutSection];
  allSections.forEach(sec => {
    sec.classList.remove("visible");
    setTimeout(() => { sec.style.display = "none"; }, 400);
  });
  setTimeout(() => {
    section.style.display = "block";
    setTimeout(() => section.classList.add("visible"), 50);
  }, 400);
}

// === FETCH JOBS IN THE PHILIPPINES ===
async function fetchJobsFromAPI(keyword = "developer", location = "Philippines") {
  jobList.innerHTML = '<div class="loader"></div>';
  const query = `${keyword} in ${location}`;
  const url = `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(query)}&num_pages=1`;

  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "9aaef381d1msh409bea36af27173p15f4ffjsne7f2a559df65", // 🔹 Replace this
      "x-rapidapi-host": "jsearch.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    const data = await response.json();
    console.log("API Response:", data);
    const jobsArray = data.data || data.jobs || data.results || [];
    if (jobsArray.length > 0) renderJobs(jobsArray);
    else jobList.innerHTML = "<p style='text-align:center; color:#00ff7f'>No jobs found in the Philippines.</p>";
  } catch (error) {
    console.error("Error fetching jobs:", error);
    jobList.innerHTML = "<p style='text-align:center; color:#ff385c'>Failed to fetch jobs. Check your API key or endpoint.</p>";
  }
}

// === RENDER JOBS ===
function renderJobs(jobs) {
  jobList.innerHTML = "";
  jobs.forEach((job, i) => {
    const div = document.createElement("div");
    div.classList.add("job-card");
    div.innerHTML = `
      <h3>${job.job_title || job.title}</h3>
      <p><strong>${job.employer_name || job.company_name || "Unknown Company"}</strong></p>
      <p>${job.job_city || job.location || "Philippines"} — ${job.job_employment_type || "N/A"}</p>
      <a href="${job.job_apply_link || "#"}" target="_blank" class="apply-btn">Apply Now</a>
    `;
    setTimeout(() => div.classList.add("show"), 100 * i);
    jobList.appendChild(div);
  });
}

// === SEARCH BUTTON ===
document.getElementById("searchBtn").addEventListener("click", () => {
  const keyword = document.getElementById("keyword").value || "developer";
  const location = document.getElementById("location").value || "Philippines";
  fetchJobsFromAPI(keyword, location);
});

// === HERO PARALLAX ===
const heroBg = document.querySelector(".hero-bg");
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 25;
  const y = (e.clientY / window.innerHeight - 0.5) * 25;
  if (heroBg) heroBg.style.transform = `scale(1.1) translate(${x}px, ${y}px)`;
});

// === EXPLORE BUTTON ===
const exploreBtn = document.getElementById("exploreBtn");
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    showSection(jobsSection);
    fetchJobsFromAPI("developer", "Philippines");
  });
}

// === LOGIN FORM ===
loginSection.addEventListener("click", (e) => {
  if (e.target === loginSection) {
    loginSection.classList.remove("visible");
    setTimeout(() => loginSection.style.display = "none", 500);
  }
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Logged in successfully!");
  loginSection.classList.remove("visible");
  setTimeout(() => loginSection.style.display = "none", 500);
});

// === SECTION SCROLL ANIMATIONS ===
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible-section");
  });
}, { threshold: 0.2 });
sections.forEach(section => observer.observe(section));

// === COMPANIES SECTION ANIMATION ===
const companyCards = document.querySelectorAll(".company-card");
const companyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.3 });
companyCards.forEach(card => companyObserver.observe(card));

// === ABOUT SECTION ANIMATION ===
const aboutElements = document.querySelectorAll(".about-text, .about-image");
const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.3 });
aboutElements.forEach(el => aboutObserver.observe(el));

// === INTERACTIVE PARTICLE BACKGROUND ===
const canvas = document.createElement("canvas");
canvas.id = "particleCanvas";
document.body.prepend(canvas);
const ctx = canvas.getContext("2d");

let particlesArray = [];
const mouse = { x: null, y: null, radius: 100 };

window.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

function initParticles() {
  particlesArray = [];
  const numberOfParticles = 150;
  for (let i = 0; i < numberOfParticles; i++) {
    const size = Math.random() * 3 + 1;
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const dx = (Math.random() - 0.5) * 1.5;
    const dy = (Math.random() - 0.5) * 1.5;
    particlesArray.push({ x, y, dx, dy, size });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let p of particlesArray) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "#00ff7f";
    ctx.fill();
  }
}

function updateParticles() {
  for (let p of particlesArray) {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    const dx = mouse.x - p.x;
    const dy = mouse.y - p.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < mouse.radius) {
      const angle = Math.atan2(dy, dx);
      p.x -= Math.cos(angle) * 5;
      p.y -= Math.sin(angle) * 5;
    }
  }
}

function animate() {
  drawParticles();
  updateParticles();
  requestAnimationFrame(animate);
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
initParticles();
animate();

// === INITIAL JOBS LOAD ===
window.addEventListener("DOMContentLoaded", () => {
  fetchJobsFromAPI("developer", "Philippines");
});
