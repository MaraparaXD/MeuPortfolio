<!-- FOOTER -->
<footer id="site-footer">
    <a href="<?php echo home_url(); ?>" class="footer-logo">WIZARD<span style="color:var(--text-muted)">TECH</span></a>

    <div class="footer-icons">
        <a href="https://github.com/MaraparaXD" target="_blank" class="footer-icon" title="GitHub">
            <i data-lucide="github" style="width:18px;height:18px"></i>
        </a>
        <a href="https://www.linkedin.com/in/tiagomaraparaleao/" target="_blank" class="footer-icon" title="LinkedIn">
            <i data-lucide="linkedin" style="width:18px;height:18px"></i>
        </a>
        <a href="mailto:tiagomaraparaleak475@gmail.com" class="footer-icon" title="Email">
            <i data-lucide="mail" style="width:18px;height:18px"></i>
        </a>
    </div>

    <p class="footer-copy">
        &copy; <span id="current-year"></span> Tiago Marapara Leão &nbsp;·&nbsp; Santarém, PA - Brasil<br>
        Sistemas de Informação @ UFOPA &nbsp;·&nbsp; Infraestrutura via Docker
    </p>
</footer>

<?php wp_footer(); ?>

<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
<script>
(function () {
    'use strict';

    /* ── Icons ─────────────────────────────────────── */
    function icons() {
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }
    icons();

    /* ── Year ───────────────────────────────────────── */
    var y = document.getElementById('current-year');
    if (y) y.textContent = new Date().getFullYear();

    /* ── Cursor ─────────────────────────────────────── */
    var dot  = document.getElementById('cursor-dot');
    var ring = document.getElementById('cursor-ring');
    var mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', function (e) {
        mx = e.clientX; my = e.clientY;
        dot.style.left  = mx + 'px';
        dot.style.top   = my + 'px';
    });

    (function animRing() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = rx + 'px';
        ring.style.top  = ry + 'px';
        requestAnimationFrame(animRing);
    })();

    document.querySelectorAll('a, button').forEach(function (el) {
        el.addEventListener('mouseenter', function () {
            ring.style.transform = 'translate(-50%,-50%) scale(1.6)';
            ring.style.borderColor = 'rgba(245,158,11,0.8)';
        });
        el.addEventListener('mouseleave', function () {
            ring.style.transform = 'translate(-50%,-50%) scale(1)';
            ring.style.borderColor = 'rgba(245,158,11,0.5)';
        });
    });

    /* ── Loader ─────────────────────────────────────── */
    (function initLoader() {
        var screen = document.getElementById('loading-screen');
        if (!screen) return;

        var mods = [
            { n: 'PYTHON_ENGINE',  i: 'terminal'    },
            { n: 'SQL_NEXUS',      i: 'database'    },
            { n: 'SECURE_OPS',     i: 'shield'      },
            { n: 'CLOUD_MATRIX',   i: 'cloud'       },
            { n: 'DATA_INSIGHT',   i: 'bar-chart-3' }
        ];

        var pick = mods[Math.floor(Math.random() * mods.length)];
        var lbl  = document.getElementById('loader-label');
        var ico  = document.getElementById('loader-icon');

        if (lbl) lbl.textContent = 'Carregando_' + pick.n + '...';
        if (ico) { ico.setAttribute('data-lucide', pick.i); icons(); }

        function dismiss() {
            screen.style.transition = 'opacity 0.6s ease';
            screen.style.opacity = '0';
            setTimeout(function () { screen.style.display = 'none'; }, 650);
        }

        var bail = setTimeout(dismiss, 4000);

        // Dismiss after bar animation (~1.8s) + small buffer
        setTimeout(function () {
            clearTimeout(bail);
            dismiss();
        }, 2200);
    })();

    /* ── Header scroll effect ───────────────────────── */
    var header = document.getElementById('site-header');
    window.addEventListener('scroll', function () {
        if (header) header.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });

    /* ── Mobile Nav ─────────────────────────────────── */
    var toggleBtn = document.getElementById('mobile-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    var menuIcon  = document.getElementById('menu-icon');

    if (toggleBtn && mobileNav) {
        toggleBtn.addEventListener('click', function () {
            var open = mobileNav.classList.toggle('open');
            if (menuIcon) {
                menuIcon.setAttribute('data-lucide', open ? 'x' : 'menu');
                icons();
            }
        });
        mobileNav.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                mobileNav.classList.remove('open');
                if (menuIcon) { menuIcon.setAttribute('data-lucide', 'menu'); icons(); }
            });
        });
    }

    /* ── Scroll Reveal ──────────────────────────────── */
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        reveals.forEach(function (el) { obs.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('visible'); });
    }

    /* ── Skill Bars ─────────────────────────────────── */
    var bars = document.querySelectorAll('.skill-bar-fill');
    if (bars.length && 'IntersectionObserver' in window) {
        var barObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    barObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        bars.forEach(function (b) { barObs.observe(b); });
    } else {
        bars.forEach(function (b) { b.classList.add('animated'); });
    }

    /* ── Hero Particles ──────────────────────────────── */
    var pContainer = document.querySelector('.hero-particles');
    if (pContainer) {
        for (var i = 0; i < 30; i++) {
            var p = document.createElement('div');
            p.className = 'hero-particle';
            var size = Math.random() * 2 + 1;
            p.style.cssText = [
                'left:' + (Math.random() * 100) + '%',
                'bottom:' + (Math.random() * -20) + '%',
                'width:' + size + 'px',
                'height:' + size + 'px',
                'animation-duration:' + (6 + Math.random() * 10) + 's',
                'animation-delay:' + (Math.random() * 8) + 's',
                'opacity:0'
            ].join(';');
            pContainer.appendChild(p);
        }
    }

})();
</script>
</body>
</html>