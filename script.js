// ====== EDIT YOUR DATA HERE ======
const skills = [
  { name: 'HTML', level: 90 },
  { name: 'CSS', level: 85 },
  { name: 'JavaScript', level: 75 },
  { name: 'Git & GitHub', level: 75 },
  { name: 'Problem solving', level: 80 },
  { name: 'Python / Java (basics)', level: 60 }
];

// Replace titles, descriptions and links with your real GitHub projects.
const projects = [
  { title: 'Personal Portfolio', type: 'Web', desc: 'This responsive portfolio built with plain HTML, CSS and JavaScript.', tags: ['HTML', 'CSS', 'JS'], code: 'https://github.com/', demo: '#', color: '#f2a93b' },
  { title: 'To-Do List App', type: 'Web', desc: 'Add, complete and delete tasks. Tasks are saved in the browser.', tags: ['JavaScript', 'localStorage'], code: 'https://github.com/', demo: '#', color: '#a9d3ee' },
  { title: 'Student Management', type: 'Software', desc: 'A small program to store and search student records.', tags: ['Java', 'OOP'], code: 'https://github.com/', demo: '', color: '#8fe0b5' }
];

const roles = ['Software Engineering Student', 'Web Developer', 'Problem Solver'];

// ====== Typing effect ======
const typed = document.getElementById('typed');
let r = 0, c = 0, del = false;
(function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1400); }
  if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 40 : 90);
})();

// ====== Skills ======
const skillList = document.getElementById('skillList');
skills.forEach(s => {
  const el = document.createElement('div');
  el.className = 'skill reveal';
  el.innerHTML = `<div><span>${s.name}</span><span>${s.level}%</span></div><div class="bar"><i data-w="${s.level}"></i></div>`;
  skillList.appendChild(el);
});
// ====== Projects with filter ======
const list = document.getElementById('projectList');
const filters = document.getElementById('filters');
function renderProjects(type) {
  list.innerHTML = '';
  projects.filter(p => type === 'All' || p.type === type).forEach(p => {
    const el = document.createElement('article');
    el.className = 'project reveal in';
    el.innerHTML = `
      <div class="thumb" style="background:${p.color}">${p.title.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
      <div class="pbody">
        <h3>${p.title}</h3><p>${p.desc}</p>
        <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
        <div class="plinks"><a href="${p.code}" target="_blank" rel="noopener">GitHub</a>${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Live demo</a>` : ''}</div>
      </div>`;
    list.appendChild(el);
  });
}

['All', ...new Set(projects.map(p => p.type))].forEach((t, i) => {
  const b = document.createElement('button');
  b.textContent = t; if (i === 0) b.className = 'on';
  b.onclick = () => {
    filters.querySelectorAll('button').forEach(x => x.classList.remove('on'));
    b.classList.add('on'); renderProjects(t);
  };
  filters.appendChild(b);
});
renderProjects('All');

// ====== Mobile menu ======
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.onclick = () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
};
menu.querySelectorAll('a').forEach(a => a.onclick = () => {
  menu.classList.remove('open'); burger.setAttribute('aria-expanded', false);
});

// ====== Theme toggle (remembered) ======
const root = document.documentElement;
try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch (e) {}
document.getElementById('theme').onclick = () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
};
// ====== Reveal on scroll + skill bars ======
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    const bar = e.target.querySelector('.bar i');
    if (bar) bar.style.width = bar.dataset.w + '%';
    io.unobserve(e.target);
  });
}, { threshold: .2 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
// ====== Active link + back to top ======
const links = [...menu.querySelectorAll('a')];
const secs = links.map(a => document.querySelector(a.getAttribute('href')));
const topBtn = document.getElementById('top');
addEventListener('scroll', () => {
  const y = scrollY + 120;
  secs.forEach((s, i) => links[i].classList.toggle('active', s.offsetTop <= y && s.offsetTop + s.offsetHeight > y));
  topBtn.classList.toggle('show', scrollY > 500);
});
topBtn.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
// ====== Contact form: validates, then opens your email app ======
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const n = name.value.trim(), m = email.value.trim(), t = msg.value.trim(), err = document.getElementById('error');
  err.className = 'error';
  if (!n || !m || !t) return err.textContent = 'Please fill in your name, email and message.';
  if (!/^\S+@\S+\.\S+$/.test(m)) return err.textContent = 'Enter a valid email address, like name@example.com.';
  err.textContent = 'Opening your email app…'; err.classList.add('ok');
  location.href = `mailto:mubarikkedir78@gmail.com?subject=${
    encodeURIComponent('Portfolio message from ' + n)}&body=${encodeURIComponent(t + '\n\nFrom: ' + n + ' (' + m + ')')}`;
});

document.getElementById('year').textContent = new Date().getFullYear();