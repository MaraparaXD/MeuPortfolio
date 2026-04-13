<article class="card-blog reveal">
    <a href="<?php the_permalink(); ?>" class="card-thumb">
        <div class="card-thumb-gradient"></div>
        <?php if (has_post_thumbnail()): ?>
            <?php the_post_thumbnail('medium', ['style' => 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover']); ?>
        <?php else: ?>
            <i data-lucide="book-open" style="width:40px;height:40px" class="card-thumb-placeholder"></i>
        <?php endif; ?>
    </a>

    <div class="card-body">
        <div class="card-meta">
            <span class="card-cat"><?php the_category(', '); ?></span>
            <span class="card-date"><?php echo get_the_date('d.m.y'); ?></span>
        </div>

        <a href="<?php the_permalink(); ?>" class="card-title"><?php the_title(); ?></a>

        <p class="card-excerpt"><?php echo get_the_excerpt(); ?></p>

        <a href="<?php the_permalink(); ?>" class="card-read">
            Ler
            <i data-lucide="arrow-right" style="width:10px;height:10px"></i>
        </a>
    </div>
</article>