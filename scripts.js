/* ═══ CURSOR ═══ */
const cur = document.getElementById('cur'), cur2 = document.getElementById('cur2');
let mx = innerWidth / 2, my = innerHeight / 2, fx = mx, fy = my;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.style.left = mx + 'px'; cur.style.top = my + 'px'; });
(function animC() { fx += (mx - fx) * .1; fy += (my - fy) * .1; cur2.style.left = fx + 'px'; cur2.style.top = fy + 'px'; requestAnimationFrame(animC); })();

/* ═══ SCROLL PROGRESS ═══ */
const prog = document.getElementById('progress');
window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.documentElement.scrollHeight - innerHeight) * 100;
    prog.style.width = pct + '%';
});


/* ═══ CANVAS PARTICLES ═══ */
const cv = document.getElementById('bgc'), ctx = cv.getContext('2d');
let W, H, pts = [];
function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
resize(); window.addEventListener('resize', resize);
class P {
    reset() {
        this.x = Math.random() * W; this.y = Math.random() * H;
        this.sz = Math.random() * .7 + .15;
        this.vx = (Math.random() - .5) * .18; this.vy = (Math.random() - .5) * .18;
        this.op = Math.random() * .35 + .05;
        const r = Math.random();
        this.col = r > .65 ? '0,229,255' : r > .35 ? '124,58,237' : '255,255,255';
    }
    constructor() { this.reset(); }
    tick() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.sz, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.col},${this.op})`; ctx.fill();
    }
}
for (let i = 0; i < 140; i++)pts.push(new P());

/* Mouse-repel effect */
let mmx = W / 2, mmy = H / 2;
document.addEventListener('mousemove', e => { mmx = e.clientX; mmy = e.clientY; });

function drawWeb() {
    for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
            const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 110) {
                ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
                ctx.strokeStyle = `rgba(0,229,255,${.035 * (1 - d / 110)})`; ctx.lineWidth = .5; ctx.stroke();
            }
        }
        /* mouse attraction — subtle */
        const mdx = mmx - pts[i].x, mdy = mmy - pts[i].y;
        const md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < 160) {
            pts[i].x += mdx * .0012; pts[i].y += mdy * .0012;
        }
    }
}
(function loop() { ctx.clearRect(0, 0, W, H); pts.forEach(p => { p.tick(); p.draw(); }); drawWeb(); requestAnimationFrame(loop); })();

/* ═══ SCROLL REVEAL ═══ */
const revEls = document.querySelectorAll('.rev,.rev-l,.acard,.titem');
const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: .1 });
revEls.forEach(el => io.observe(el));

/* ═══ ACTIVE NAV ═══ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let cur2s = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 200) cur2s = s.id;
    });
    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + cur2s);
    });
    /* Nav bg */
    document.getElementById('topnav').style.background =
        window.scrollY > 50 ? 'rgba(6,8,16,.97)' : 'rgba(6,8,16,.75)';
});

/* ═══ CARD TILT ═══ */
const hcard = document.getElementById('hcard');
if (hcard) {
    hcard.addEventListener('mousemove', e => {
        const r = hcard.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width - .5;
        const cy = (e.clientY - r.top) / r.height - .5;
        hcard.style.transform = `perspective(600px) rotateY(${cx * 12}deg) rotateX(${-cy * 10}deg) translateY(-4px)`;
    });
    hcard.addEventListener('mouseleave', () => { hcard.style.transform = 'perspective(600px) rotateY(0) rotateX(0) translateY(0)'; });
}

/* ═══ MOBILE MENU ═══ */
const ham = document.getElementById('ham'), mobmenu = document.getElementById('mobmenu'), veil = document.getElementById('veil');
function openM() { mobmenu.classList.add('open'); veil.classList.add('show'); ham.classList.add('open'); }
function closeM() { mobmenu.classList.remove('open'); veil.classList.remove('show'); ham.classList.remove('open'); }
ham.addEventListener('click', () => { mobmenu.classList.contains('open') ? closeM() : openM(); });
veil.addEventListener('click', closeM);
/* Close on ESC */
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeM(); });

/* ═══ SMOOTH SCROLL ═══ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) t.scrollIntoView({ behavior: 'smooth' });
    });
});

/* ═══ MAGNETIC BUTTONS ═══ */
document.querySelectorAll('.btn-p,.btn-g,.clink').forEach(btn => {
    btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const cx = e.clientX - r.left - r.width / 2;
        const cy = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${cx * .18}px,${cy * .18}px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0,0)';
    });
});

/* ═══ COUNTER ANIMATION on stats ═══ */
function animCount(el, target, suffix = '') {
    let start = 0, dur = 1400, step = dur / 60;
    const inc = target / 60;
    const timer = setInterval(() => {
        start = Math.min(start + inc, target);
        el.innerHTML = `<em>${Math.round(start)}</em>${suffix}`;
        if (start >= target) clearInterval(timer);
    }, step / 60 * 1000 / 60);
}
const statsObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const ns = e.target.querySelectorAll('.stat-n');
            if (ns[0]) animCount(ns[0], 2, '+');
            if (ns[1]) animCount(ns[1], 10, '+');
            statsObs.unobserve(e.target);
        }
    });
}, { threshold: .5 });
const statsEl = document.querySelector('.hstats');
if (statsEl) statsObs.observe(statsEl);