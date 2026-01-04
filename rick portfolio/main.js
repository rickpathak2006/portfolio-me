/* =========================
   CUSTOM CURSOR
========================= */
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */
const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect().top;
    if (rect < window.innerHeight - 100) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // trigger on load


/* =========================
   SLIDING SYSTEM PANEL
========================= */
const panel = document.getElementById('infoPanel');
const panelToggle = document.getElementById('panelToggle');
const closePanel = document.getElementById('closePanel');

panelToggle.addEventListener('click', () => {
  panel.classList.add('active');
});

closePanel.addEventListener('click', () => {
  panel.classList.remove('active');
});


/* =========================
   PERSONA MODES
========================= */
function persona(mode) {
  if (mode === 'pro') {
    document.body.style.filter = 'none';
    alert('Recruiter Mode Activated');
  }

  if (mode === 'anime') {
    document.body.style.filter = 'hue-rotate(120deg) saturate(1.3)';
    alert('Anime Mode Activated');
  }
}


/* =========================
   AI BOT RESPONSES
========================= */
function aiReply(type) {
  const output = document.getElementById('aiText');

  if (type === 'skills') {
    output.innerText = 'Software Development, Artificial Intelligence, Web Development';
  }

  if (type === 'projects') {
    output.innerText = 'Futuristic Portfolio, AI Systems, Interactive Web Interfaces';
  }

  if (type === 'contact') {
    output.innerText = 'Email: your-email@example.com';
  }
}


/* =========================
   COMMAND PALETTE (CTRL + K)
========================= */
const commandPalette = document.getElementById('commandPalette');
const cmdInput = document.getElementById('cmdInput');

document.addEventListener('keydown', e => {
  if (e.ctrlKey && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    commandPalette.style.display = 'block';
    cmdInput.focus();
  }

  if (e.key === 'Escape') {
    commandPalette.style.display = 'none';
    cmdInput.value = '';
  }
});

cmdInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const value = e.target.value.toLowerCase();

    if (value.includes('github')) {
      window.open('https://github.com/YOUR_GITHUB_USERNAME', '_blank');
    }

    if (value.includes('resume')) {
      window.open('resume.pdf', '_blank');
    }

    if (value.includes('contact')) {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
      });
    }

    e.target.value = '';
    commandPalette.style.display = 'none';
  }
});
