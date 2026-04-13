<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>

<!-- Custom Cursor -->
<div class="cursor-dot" id="cursor-dot"></div>
<div class="cursor-ring" id="cursor-ring"></div>

<!-- Circuit Background -->
<div class="circuit-bg"></div>

<!-- LOADER -->
<div id="loading-screen">
    <div class="loader-rune">
        <i id="loader-icon" data-lucide="terminal" style="width:28px;height:28px;color:var(--amber)"></i>
    </div>
    <div class="loader-text" id="loader-label">Iniciando_Sistema...</div>
    <div class="loader-bar-track">
        <div class="loader-bar-fill"></div>
    </div>
</div>

<!-- HEADER -->
<header id="site-header">
    <a href="<?php echo home_url(); ?>" class="site-logo">WIZARD<span>TECH</span></a>

    <nav>
        <ul class="nav-links">
            <li><a href="<?php echo home_url(); ?>">Home</a></li>
            <li><a href="<?php echo site_url('/sobre'); ?>">Sobre</a></li>
            <li><a href="<?php echo site_url('/projetos'); ?>">Projetos</a></li>
            <li><a href="<?php echo site_url('/blog'); ?>">Blog</a></li>
            <li><a href="<?php echo site_url('/contato'); ?>" class="nav-cta">Contato</a></li>
        </ul>
    </nav>

    <button id="mobile-toggle" aria-label="Menu">
        <i data-lucide="menu" id="menu-icon" style="width:20px;height:20px"></i>
    </button>
</header>

<!-- MOBILE NAV -->
<div id="mobile-nav">
    <a href="<?php echo home_url(); ?>">Home</a>
    <a href="<?php echo site_url('/sobre'); ?>">Sobre</a>
    <a href="<?php echo site_url('/projetos'); ?>">Projetos</a>
    <a href="<?php echo site_url('/blog'); ?>">Blog</a>
    <a href="<?php echo site_url('/contato'); ?>">Contato</a>
</div>

<div class="spacer-header"></div>