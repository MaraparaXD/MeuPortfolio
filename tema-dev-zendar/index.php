<?php get_header(); ?>

<main class="z-content">

    <!-- HERO -->
    <section id="hero">
        <div class="hero-particles"></div>

        <div class="hero-inner">
            <div class="hero-eyebrow">
                <i data-lucide="zap" style="width:12px;height:12px;display:inline;vertical-align:middle;margin-right:6px"></i>
                DevSecOps · Data Engineering · Cloud Infrastructure
            </div>

            <h1 class="hero-title glitch" data-text="Mestre da Torre">
                Mestre da Torre
            </h1>

            <p class="hero-subtitle">
                Transformando dados complexos em insights precisos e protegendo infraestruturas com feitiçaria digital. Bem-vindo ao grimório.
            </p>

            <div class="hero-tags">
                <span class="hero-tag">Python</span>
                <span class="hero-tag">Docker</span>
                <span class="hero-tag">SQL</span>
                <span class="hero-tag">Linux</span>
                <span class="hero-tag">Segurança</span>
                <span class="hero-tag">Automação</span>
            </div>

            <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
                <a href="<?php echo site_url('/projetos'); ?>" style="font-family:var(--mono);font-size:9px;letter-spacing:.3em;text-transform:uppercase;color:var(--bg);background:var(--amber);padding:.9rem 2rem;text-decoration:none;transition:box-shadow .3s" onmouseover="this.style.boxShadow='var(--amber-glow)'" onmouseout="this.style.boxShadow='none'">
                    Ver Projetos
                </a>
                <a href="<?php echo site_url('/contato'); ?>" style="font-family:var(--mono);font-size:9px;letter-spacing:.3em;text-transform:uppercase;color:var(--amber);border:1px solid rgba(245,158,11,.4);padding:.9rem 2rem;text-decoration:none;transition:background .3s" onmouseover="this.style.background='rgba(245,158,11,.08)'" onmouseout="this.style.background='transparent'">
                    Contactar
                </a>
            </div>
        </div>

        <div class="hero-scroll">
            <i data-lucide="chevron-down" style="width:14px;height:14px"></i>
            scroll
        </div>
    </section>

    <!-- LATEST POSTS -->
    <section class="section" style="background:rgba(14,14,14,0.6);border-top:1px solid var(--border);border-bottom:1px solid var(--border)">
        <div class="container">
            <div style="text-align:center;margin-bottom:3.5rem" class="reveal">
                <div class="section-label">
                    <i data-lucide="book-open" style="width:10px;height:10px"></i>
                    Últimas Descobertas
                </div>
                <h2 class="section-title">Pergaminhos Recentes</h2>
            </div>

            <div class="grid-3">
                <?php
                $q = new WP_Query(['posts_per_page' => 3]);
                if ($q->have_posts()):
                    while ($q->have_posts()): $q->the_post();
                        get_template_part('template-parts/content', 'blog');
                    endwhile;
                    wp_reset_postdata();
                endif;
                ?>
            </div>

            <div style="text-align:center;margin-top:3rem" class="reveal">
                <a href="<?php echo site_url('/blog'); ?>" style="font-family:var(--mono);font-size:9px;letter-spacing:.3em;text-transform:uppercase;color:var(--amber);border:1px solid var(--border);padding:.8rem 2rem;text-decoration:none;display:inline-block;transition:border-color .3s,background .3s" onmouseover="this.style.borderColor='var(--border-hi)';this.style.background='rgba(245,158,11,.05)'" onmouseout="this.style.borderColor='var(--border)';this.style.background='transparent'">
                    Ver Todo o Acervo
                </a>
            </div>
        </div>
    </section>

    <!-- STATS -->
    <section class="section">
        <div class="container">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:2px;border:1px solid var(--border)" class="reveal">
                <?php
                $stats = [
                    ['3+',   'Anos de Experiência',   'calendar'],
                    ['15+',  'Projetos Concluídos',    'folder'],
                    ['5',    'Stacks Dominadas',        'layers'],
                    ['100%', 'Café por Litragem',      'coffee'],
                ];
                foreach ($stats as $s): ?>
                <div style="padding:2.5rem;text-align:center;border-right:1px solid var(--border);position:relative;overflow:hidden">
                    <div style="font-family:var(--serif);font-size:2.5rem;font-weight:900;color:var(--amber);text-shadow:var(--amber-glow);line-height:1"><?= $s[0] ?></div>
                    <div style="font-family:var(--mono);font-size:9px;letter-spacing:.25em;text-transform:uppercase;color:var(--text-dim);margin-top:.75rem"><?= $s[1] ?></div>
                    <i data-lucide="<?= $s[2] ?>" style="position:absolute;bottom:1rem;right:1rem;width:20px;height:20px;color:var(--text-muted);opacity:.4"></i>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

</main>

<?php get_footer(); ?>