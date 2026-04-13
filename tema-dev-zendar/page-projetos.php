<?php
/* Template Name: Grimório de Projetos */
get_header(); ?>

<main class="z-content">

    <section style="padding:6rem 0 3rem;text-align:center">
        <div class="container reveal">
            <div class="section-label">
                <i data-lucide="folder-open" style="width:10px;height:10px"></i>
                Grimório de Artefactos
            </div>
            <h1 class="section-title" style="margin-bottom:1rem">Projetos & Criações</h1>
            <p style="font-family:var(--body);font-style:italic;color:var(--text-dim);max-width:500px;margin:0 auto;font-size:1.05rem">
                Cada projeto é um feitiço materializado — código que resolve problemas reais.
            </p>
        </div>
    </section>

    <div class="rune-divider container"><div class="rune-center"></div></div>

    <section class="section" style="padding-top:2rem">
        <div class="container">
            <div class="grid-4" id="projects-grid">
                <?php
                $args = ['post_type' => 'post', 'category_name' => 'projetos', 'posts_per_page' => -1];
                $proj = new WP_Query($args);
                if ($proj->have_posts()):
                    while ($proj->have_posts()): $proj->the_post();
                        get_template_part('template-parts/content', 'projeto');
                    endwhile;
                    wp_reset_postdata();
                else: ?>
                    <p style="font-family:var(--mono);color:var(--text-dim);font-size:12px;grid-column:1/-1">
                        // Nenhum projeto catalogado ainda.
                    </p>
                <?php endif; ?>
            </div>
        </div>
    </section>

</main>

<?php get_footer(); ?>