<?php get_header(); ?>

<!--============ navigation ================-->
<?php get_template_part('includes/navigation'); ?>



<!---------------------- post-container------------------ -->
<div class="post-container">
    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>

            <h1><?php the_title(); ?></h1>
            <div><?php the_content(); ?></div>

    <?php endwhile;
    endif; ?>
</div>

<?php get_footer(); ?>