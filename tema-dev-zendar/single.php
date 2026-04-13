<?php get_header(); ?>

<main class="z-content">

    <?php if (have_posts()): while (have_posts()): the_post(); ?>

    <!-- POST HEADER -->
    <section style="padding:5rem 0 3rem;text-align:center;border-bottom:1px solid var(--border)">
        <div class="container-sm reveal">
            <div style="display:inline-flex;align-items:center;gap:.5rem;font-family:var(--mono);font-size:8px;letter-spacing:.3em;text-transform:uppercase;color:var(--amber);border:1px solid var(--border);padding:.35rem 1rem;margin-bottom:1.5rem">
                <?php the_category(' · '); ?>
            </div>

            <h1 style="font-family:var(--serif);font-size:clamp(2rem,4vw,3.2rem);font-weight:700;color:var(--text);line-height:1.15;margin-bottom:1.5rem">
                <?php the_title(); ?>
            </h1>

            <div style="font-family:var(--mono);font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--text-muted)">
                <?php echo get_the_date(); ?> &nbsp;·&nbsp; <?php the_author(); ?> &nbsp;·&nbsp;
                <span style="color:rgba(245,158,11,0.5)">// Santarém-PA</span>
            </div>
        </div>
    </section>

    <!-- FEATURED IMAGE -->
    <?php if (has_post_thumbnail()): ?>
    <div style="border-bottom:1px solid var(--border)">
        <div class="container-sm" style="padding-top:2rem;padding-bottom:0">
            <div style="border:1px solid var(--border);overflow:hidden;max-height:420px">
                <?php the_post_thumbnail('full', ['style' => 'width:100%;height:100%;object-fit:cover;opacity:.7;display:block']); ?>
            </div>
        </div>
    </div>
    <?php endif; ?>

    <!-- POST CONTENT -->
    <section style="padding:4rem 0">
        <div class="container-sm">
            <div class="post-content reveal">
                <?php the_content(); ?>
            </div>

            <!-- Tags -->
            <?php $tags = get_the_tags(); if ($tags): ?>
            <div style="margin-top:3rem;padding-top:2rem;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;gap:.5rem;align-items:center">
                <span style="font-family:var(--mono);font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:var(--text-muted);margin-right:.5rem">
                    <i data-lucide="tag" style="width:10px;height:10px;display:inline;vertical-align:middle"></i>
                </span>
                <?php foreach ($tags as $tag): ?>
                <a href="<?php echo get_tag_link($tag); ?>" style="font-family:var(--mono);font-size:8px;letter-spacing:.15em;text-transform:uppercase;color:var(--text-dim);border:1px solid var(--border);padding:.25rem .6rem;text-decoration:none;transition:border-color .3s,color .3s" onmouseover="this.style.borderColor='var(--border-hi)';this.style.color='var(--amber)'" onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--text-dim)'">
                    <?= $tag->name ?>
                </a>
                <?php endforeach; ?>
            </div>
            <?php endif; ?>

            <!-- Nav -->
            <div style="margin-top:3rem;padding-top:2rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
                <a href="<?php echo home_url('/blog'); ?>" style="font-family:var(--mono);font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--amber-dim);text-decoration:none;display:flex;align-items:center;gap:.4rem;transition:color .3s" onmouseover="this.style.color='var(--amber)'" onmouseout="this.style.color='var(--amber-dim)'">
                    <i data-lucide="chevron-left" style="width:12px;height:12px"></i>
                    Voltar ao Acervo
                </a>

                <?php $next = get_next_post(); if ($next): ?>
                <a href="<?php echo get_permalink($next); ?>" style="font-family:var(--mono);font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--amber-dim);text-decoration:none;display:flex;align-items:center;gap:.4rem;transition:color .3s;text-align:right;max-width:240px" onmouseover="this.style.color='var(--amber)'" onmouseout="this.style.color='var(--amber-dim)'">
                    <span style="line-height:1.3"><?= $next->post_title ?></span>
                    <i data-lucide="chevron-right" style="width:12px;height:12px;flex-shrink:0"></i>
                </a>
                <?php endif; ?>
            </div>
        </div>
    </section>

    <?php endwhile; endif; ?>

    <!-- END SIGNAL -->
    <div style="border-top:1px solid var(--border);padding:2rem;text-align:center">
        <div style="font-family:var(--mono);font-size:8px;letter-spacing:.3em;text-transform:uppercase;color:var(--text-muted);display:inline-flex;align-items:center;gap:.6rem">
            <span style="width:5px;height:5px;background:var(--amber-dim);border-radius:50%;animation:pulse 2s infinite"></span>
            Fim_da_Transmissão
        </div>
    </div>

</main>

<style>
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.2} }
</style>

<?php get_footer(); ?>