<?php
/*
 * Template Name: Sobre Mim (Timeline)
 */
get_header(); ?>

<main class="z-content">

    <!-- HEADER -->
    <section style="padding:6rem 0 3rem;text-align:center">
        <div class="container reveal">
            <div class="section-label">
                <i data-lucide="user" style="width:10px;height:10px"></i>
                Sobre o Mago
            </div>
            <h1 class="section-title" style="margin-bottom:1rem">O Caminho do Desenvolvedor</h1>
            <p style="font-family:var(--body);font-style:italic;color:var(--text-dim);max-width:560px;margin:0 auto;font-size:1.05rem">
                "Não me contento em apenas instalar software — o meu foco é arquitetar soluções, mergulhar em dados e garantir que a magia continue segura."
            </p>
        </div>
    </section>

    <div class="rune-divider container"><div class="rune-center"></div></div>

    <!-- TIMELINE + SKILLS -->
    <section class="section" style="padding-top:2rem">
        <div class="container">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6rem;align-items:start">

                <!-- Timeline -->
                <div class="reveal">
                    <div class="section-label" style="margin-bottom:2rem">
                        <i data-lucide="git-branch" style="width:10px;height:10px"></i>
                        Jornada
                    </div>

                    <div class="timeline">
                        <div class="timeline-item">
                            <div class="timeline-dot"></div>
                            <div class="timeline-year">2021 — Presente</div>
                            <div class="timeline-role">Sistemas de Informação</div>
                            <div class="timeline-where">UFOPA · Santarém, PA</div>
                            <div class="timeline-desc">Bacharelado focado em engenharia de software, banco de dados e segurança da informação. Participação em pesquisas de automação com Python.</div>
                        </div>

                        <div class="timeline-item">
                            <div class="timeline-dot"></div>
                            <div class="timeline-year">2022</div>
                            <div class="timeline-role">Iniciação em DevSecOps</div>
                            <div class="timeline-where">Self-directed · Docker, Linux</div>
                            <div class="timeline-desc">Construção de ambientes isolados com Docker Compose, configuração de servidores e primeiros projetos de automação de infraestrutura.</div>
                        </div>

                        <div class="timeline-item">
                            <div class="timeline-dot"></div>
                            <div class="timeline-year">2023</div>
                            <div class="timeline-role">Engenharia de Dados</div>
                            <div class="timeline-where">Projetos Pessoais · Python, SQL</div>
                            <div class="timeline-desc">Desenvolvimento de pipelines de dados, dashboards analíticos e scripts de extração e transformação de dados brutos.</div>
                        </div>

                        <div class="timeline-item">
                            <div class="timeline-dot"></div>
                            <div class="timeline-year">2024 — Atual</div>
                            <div class="timeline-role">Portfólio WizardTech</div>
                            <div class="timeline-where">WordPress · PHP · Docker</div>
                            <div class="timeline-desc">Desenvolvimento deste portfólio como sistema completo: tema customizado, deploy containerizado e pipeline de conteúdo técnico.</div>
                        </div>
                    </div>
                </div>

                <!-- Skills -->
                <div class="reveal reveal-delay-2">
                    <div class="section-label" style="margin-bottom:2rem">
                        <i data-lucide="cpu" style="width:10px;height:10px"></i>
                        Arsenal Técnico
                    </div>

                    <?php
                    $skills = [
                        ['Python',     90],
                        ['SQL',        85],
                        ['Docker',     80],
                        ['Linux',      85],
                        ['PHP / WP',   70],
                        ['Segurança',  75],
                        ['Git',        88],
                        ['Redes',      72],
                    ];
                    foreach ($skills as $sk): ?>
                    <div class="skill-bar-wrap">
                        <div class="skill-bar-label">
                            <span><?= $sk[0] ?></span>
                            <span><?= $sk[1] ?>%</span>
                        </div>
                        <div class="skill-bar-track">
                            <div class="skill-bar-fill" style="width:<?= $sk[1] ?>%"></div>
                        </div>
                    </div>
                    <?php endforeach; ?>

                    <div style="margin-top:3rem">
                        <div class="section-label" style="margin-bottom:1.5rem">
                            <i data-lucide="layers" style="width:10px;height:10px"></i>
                            Stack Principal
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:.6rem">
                            <?php
                            $stack = ['Python','Docker','PostgreSQL','Linux','Bash','PHP','WordPress','Git','Nginx','FastAPI','Pandas','SQLAlchemy'];
                            foreach ($stack as $t): ?>
                            <span style="font-family:var(--mono);font-size:9px;letter-spacing:.15em;text-transform:uppercase;color:var(--text-dim);border:1px solid var(--border);padding:.3rem .7rem"><?= $t ?></span>
                            <?php endforeach; ?>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- CTA -->
    <section style="padding:5rem 0;border-top:1px solid var(--border);text-align:center">
        <div class="container reveal">
            <div class="section-label" style="justify-content:center;margin-bottom:1.5rem">
                <i data-lucide="send" style="width:10px;height:10px"></i>
                Próximo Passo
            </div>
            <h2 class="section-title" style="margin-bottom:2rem">Vamos Construir Algo?</h2>
            <a href="<?php echo site_url('/contato'); ?>" style="font-family:var(--mono);font-size:9px;letter-spacing:.3em;text-transform:uppercase;color:var(--bg);background:var(--amber);padding:1rem 2.5rem;text-decoration:none;display:inline-block;transition:box-shadow .3s" onmouseover="this.style.boxShadow='var(--amber-glow)'" onmouseout="this.style.boxShadow='none'">
                Invocar o Mago
            </a>
        </div>
    </section>

</main>

<?php get_footer(); ?>