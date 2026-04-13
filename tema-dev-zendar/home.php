<?php get_header(); ?>

<main class="z-content">

    <section style="padding:6rem 0 3rem;text-align:center">
        <div class="container reveal">
            <div class="section-label">
                <i data-lucide="book-open" style="width:10px;height:10px"></i>
                Arquivos_de_Conhecimento
            </div>
            <h1 class="section-title" style="margin-bottom:1rem">Pergaminhos do Zendar</h1>
            <p style="font-family:var(--body);font-style:italic;color:var(--text-dim);max-width:520px;margin:0 auto;font-size:1.05rem">
                Artigos, reflexões e tutoriais escritos diretamente das trincheiras da TI.
            </p>
        </div>
    </section>

    <div class="rune-divider container"><div class="rune-center"></div></div>

    <section class="section" style="padding-top:2rem">
        <div class="container">
            <div class="grid-auto">
                <?php if (have_posts()): while (have_posts()): the_post();
                    get_template_part('template-parts/content', 'blog');
                endwhile; else: ?>
                    <p style="font-family:var(--mono);color:var(--text-dim);font-size:12px">
                        // Nenhum pergaminho encontrado no acervo.
                    </p>
                <?php endif; ?>
            </div>

            <div style="margin-top:4rem">
                <?php the_posts_pagination([
                    'prev_text' => '<i data-lucide="chevron-left" style="width:14px;height:14px"></i> Anterior',
                    'next_text' => 'Próximo <i data-lucide="chevron-right" style="width:14px;height:14px"></i>',
                    'class' => 'pagination',
                ]); ?>
            </div>
        </div>
    </section>

</main>

<?php get_footer(); ?>