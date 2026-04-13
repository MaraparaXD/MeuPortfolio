<?php
/**
 * WIZARDTECH — Functions
 */

function zendar_theme_setup() {
    add_theme_support('post-thumbnails');
    add_theme_support('title-tag');
    add_theme_support('html5', ['search-form','comment-form','comment-list','gallery','caption']);
    register_nav_menus(['primary' => __('Menu Principal', 'dev-zendar')]);
}
add_action('after_setup_theme', 'zendar_theme_setup');

function zendar_enqueue_assets() {
    // Google Fonts
    wp_enqueue_style(
        'zendar-fonts',
        'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=JetBrains+Mono:ital,wght@0,300;0,400;0,700;1,300&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&display=swap',
        [],
        null
    );
    // Theme stylesheet
    wp_enqueue_style(
        'zendar-style',
        get_stylesheet_uri(),
        ['zendar-fonts'],
        wp_get_theme()->get('Version')
    );
}
add_action('wp_enqueue_scripts', 'zendar_enqueue_assets');

// Remove admin bar for non-admins
add_filter('show_admin_bar', function($show) {
    return current_user_can('administrator') ? $show : false;
});

// Excerpt length
add_filter('excerpt_length', function() { return 20; });
add_filter('excerpt_more', function() { return '...'; });