<?php
$cats = get_the_category();
$cat_slug = $cats ? $cats[0]->slug : 'misc';
$cat_name = $cats ? $cats[0]->name : '—';
?>
<div class="card-project reveal" data-category="<?= esc_attr($cat_slug) ?>">

    <div class="card-thumb" style="height:160px">
        <div class="card-thumb-gradient"></div>
        <?php if (has_post_thumbnail()): ?>
            <?php the_post_thumbnail('medium', ['style' => 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.4']); ?>
        <?php else: ?>
            <i data-lucide="code-2" style="width:32px;height:32px;color:var(--text-muted)"></i>
        <?php endif; ?>
    </div>

    <div class="card-body">
        <div style="font-family:var(--mono);font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:var(--amber);margin-bottom:.6rem">
            [<?= esc_html($cat_name) ?>]
        </div>

        <div class="card-title" style="margin-bottom:.6rem;display:block"><?php the_title(); ?></div>

        <p class="card-excerpt"><?php echo get_the_excerpt(); ?></p>

        <a href="<?php the_permalink(); ?>" class="btn-primary" style="display:block;text-align:center;text-decoration:none;margin-top:auto">
            Ler Pergaminho
        </a>
    </div>
</div>